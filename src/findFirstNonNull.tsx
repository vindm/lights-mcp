export function findFirstNonNull(...values) {
    return values.find(value => value !== null && value !== undefined);
}