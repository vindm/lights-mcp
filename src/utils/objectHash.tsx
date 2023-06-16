export function objectHash(obj) {
    if (obj == null) return 0
    let str = JSON.stringify(obj);
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
        hash = (hash * 33) ^ str.charCodeAt(i);
    }
    return hash >>> 0;
}