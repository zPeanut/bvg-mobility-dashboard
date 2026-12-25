export function cssValue(name: string): string {
    return getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
}

export function cssNumber(name: string): number {
    const value = parseFloat(cssValue(name));

    if (!Number.isFinite(value)) {
        throw new Error(`Invalid CSS variable: --${name}`);
    }

    return value;
}