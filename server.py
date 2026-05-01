"""Home Assistant Lights MCP Server"""
import os, json, urllib.request, urllib.error
from mcp.server.fastmcp import FastMCP

HA_URL = os.environ.get("HA_URL", "http://localhost:8123")
HA_TOKEN = os.environ.get("HA_TOKEN", "")
mcp = FastMCP("Home Assistant Lights")

NAMED_COLORS = {
    "warm_white": {"color_temp_kelvin": 2700}, "cool_white": {"color_temp_kelvin": 4000},
    "daylight": {"color_temp_kelvin": 5500}, "red": {"rgb_color": [255,0,0]},
    "green": {"rgb_color": [0,255,0]}, "blue": {"rgb_color": [0,0,255]},
    "purple": {"rgb_color": [128,0,255]}, "pink": {"rgb_color": [255,105,180]},
    "orange": {"rgb_color": [255,165,0]}, "yellow": {"rgb_color": [255,255,0]},
    "cyan": {"rgb_color": [0,255,255]},
}

def _ha(method, path, body=None):
    if not HA_TOKEN: raise RuntimeError("HA_TOKEN not set")
    url = f"{HA_URL}/api/{path}"
    headers = {"Authorization": f"Bearer {HA_TOKEN}", "Content-Type": "application/json"}
    data = json.dumps(body).encode() if body else None
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return json.loads(resp.read().decode())
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HA API error {e.code}: {e.read().decode() if e.fp else ''}")
    except urllib.error.URLError as e:
        raise RuntimeError(f"Cannot reach HA at {HA_URL}: {e.reason}")

def _lights():
    return [s for s in _ha("GET", "states") if s["entity_id"].startswith("light.")]

def _resolve(name):
    if name.startswith("light."): return name
    lights = _lights()
    nl = name.lower().strip()
    for l in lights:
        if l["attributes"].get("friendly_name","").lower() == nl: return l["entity_id"]
    for l in lights:
        fn = l["attributes"].get("friendly_name","").lower()
        if nl in fn or nl in l["entity_id"].lower(): return l["entity_id"]
    return f"light.{name}" if not name.startswith("light.") else name

def _fname(eid):
    try: return _ha("GET", f"states/{eid}")["attributes"].get("friendly_name", eid)
    except: return eid

@mcp.tool()
def list_lights() -> str:
    """List all lights and their current state (on/off, brightness, color)."""
    lights = _lights()
    if not lights: return "No lights found."
    results = []
    for l in lights:
        name = l["attributes"].get("friendly_name", l["entity_id"])
        info = f"- {name} ({l['entity_id']}): {l['state']}"
        if l["state"] == "on":
            a = l["attributes"]
            if "brightness" in a: info += f", {round(a['brightness']/255*100)}%"
            if "color_temp_kelvin" in a: info += f", {a['color_temp_kelvin']}K"
            if "rgb_color" in a: info += f", rgb{tuple(a['rgb_color'])}"
        results.append(info)
    return "\n".join(results)

@mcp.tool()
def turn_on(entity_id: str, brightness_pct: int = 0) -> str:
    """Turn on a light. entity_id: light entity ID or name. brightness_pct: optional 1-100, 0 means default."""
    eid = _resolve(entity_id)
    data = {"entity_id": eid}
    if brightness_pct > 0: data["brightness_pct"] = max(1, min(100, brightness_pct))
    _ha("POST", "services/light/turn_on", data)
    msg = f"Turned on {_fname(eid)}"
    if brightness_pct > 0: msg += f" at {brightness_pct}%"
    return msg

@mcp.tool()
def turn_off(entity_id: str) -> str:
    """Turn off a light. entity_id: light entity ID or name."""
    eid = _resolve(entity_id)
    _ha("POST", "services/light/turn_off", {"entity_id": eid})
    return f"Turned off {_fname(eid)}"

@mcp.tool()
def set_brightness(entity_id: str, brightness_pct: int) -> str:
    """Set brightness. entity_id: light ID or name. brightness_pct: 1-100."""
    eid = _resolve(entity_id)
    _ha("POST", "services/light/turn_on", {"entity_id": eid, "brightness_pct": max(1,min(100,brightness_pct))})
    return f"Set {_fname(eid)} to {brightness_pct}%"

@mcp.tool()
def set_color(entity_id: str, color: str) -> str:
    """Set color. entity_id: light ID or name. color: named (warm_white, red, blue...), hex (#FF0000), or Kelvin (3000K)."""
    eid = _resolve(entity_id)
    data = {"entity_id": eid}
    c = color.lower().strip()
    if c in NAMED_COLORS: data.update(NAMED_COLORS[c])
    elif c.endswith("k") and c[:-1].isdigit(): data["color_temp_kelvin"] = int(c[:-1])
    elif c.startswith("#") and len(c)==7: data["rgb_color"] = [int(c[1:3],16),int(c[3:5],16),int(c[5:7],16)]
    else: return f"Unknown color '{color}'. Use: {', '.join(NAMED_COLORS.keys())}, hex, or Kelvin."
    _ha("POST", "services/light/turn_on", data)
    return f"Set {_fname(eid)} to {color}"

@mcp.tool()
def toggle(entity_id: str) -> str:
    """Toggle a light on/off. entity_id: light ID or name."""
    eid = _resolve(entity_id)
    _ha("POST", "services/light/toggle", {"entity_id": eid})
    return f"Toggled {_fname(eid)}"

@mcp.tool()
def all_lights_off() -> str:
    """Turn off all lights."""
    on = [l for l in _lights() if l["state"]=="on"]
    if not on: return "All lights already off."
    for l in on: _ha("POST", "services/light/turn_off", {"entity_id": l["entity_id"]})
    return f"Turned off {len(on)} lights"

@mcp.tool()
def all_lights_on(brightness_pct: int = 100) -> str:
    """Turn on all lights. brightness_pct: 1-100, default 100."""
    lights = _lights()
    for l in lights: _ha("POST", "services/light/turn_on", {"entity_id": l["entity_id"], "brightness_pct": brightness_pct})
    return f"Turned on {len(lights)} lights at {brightness_pct}%"

if __name__ == "__main__":
    mcp.run()
