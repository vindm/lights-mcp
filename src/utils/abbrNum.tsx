

export function abbrNum(number: number): string {
    const suffixes: string[] = ['', 'k', 'M', 'B', 'T']; // List of suffixes for thousands, millions, billions, trillions, etc.

    // Handle numbers less than 1 with decimals
    if (0 < number && number < 1) {
        // Convert to string and remove leading '0.'
        const result = number.toString().substring(1);
        return result;
    }

    // Handle numbers greater than or equal to 1
    let numAbs = Math.abs(number); // Get absolute value of the number

    // Determine the appropriate suffix index
    let suffixIndex = 0;
    while (numAbs >= 1000 && suffixIndex < suffixes.length - 1) {
        numAbs /= 1000;
        suffixIndex++;
    }

    // Use the appropriate decimal precision based on the value
    let precision = 0;
    if (numAbs < 10) {
        precision = 1;
    } else if (numAbs < 100) {
        precision = 0;
    }

    // Format the number with the suffix
    const result = `${numAbs.toFixed(precision)}${suffixes[suffixIndex]}`;

    return result;
}
