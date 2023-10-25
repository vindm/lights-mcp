function hexToHSL(hex: string) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = (max + min) / 2;
    let s: number;
    const l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
            case g:
                h = (b - r) / d + 2;
                break;
            case b:
                h = (r - g) / d + 4;
                break;
        }
        h /= 6;
    }

    return { h: h * 360, s: s * 100, l: l * 100 };
}
function hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;
    let r, g, b;

    if (h < 60) { r = c, g = x, b = 0; }
    else if (h < 120) { r = x, g = c, b = 0; }
    else if (h < 180) { r = 0, g = c, b = x; }
    else if (h < 240) { r = 0, g = x, b = c; }
    else if (h < 300) { r = x, g = 0, b = c; }
    else { r = c, g = 0, b = x; }

    r = Math.round((r + m) * 255).toString(16).padStart(2, '0');
    g = Math.round((g + m) * 255).toString(16).padStart(2, '0');
    b = Math.round((b + m) * 255).toString(16).padStart(2, '0');

    return `#${r}${g}${b}`.toUpperCase();
}


export function generateAnalogousColors(primaryHex: string, n: number) {
    const primaryHSL = hexToHSL(primaryHex);
    const analogousColors = [];
    const {h, s, l} = primaryHSL;

    const angle = 57; // You can adjust this value for a different spread of colors


    for (let i = 0; i < n; i++) {
        const hAnalogous = (h - angle * i+360) % 360;
        const sAnalogous = Math.max(s + 0, 0);

        // Adjust the lightness by a fixed amount, ensuring it stays within [0, 100]
        const lAnalogous = Math.min(Math.max(l + 10, 0), 100);
        analogousColors.push(hslToHex(hAnalogous, sAnalogous, lAnalogous));
    }

    return analogousColors;
}