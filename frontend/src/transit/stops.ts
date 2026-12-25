import type { Route, Stop, stopsByDirection } from "./types.ts";

function bySequence(a: Stop, b: Stop) {
    return a.properties.sequence - b.properties.sequence;
}

export function stopKey(stop: Stop) {
    const {
        line,
        direction,
        sequence
    } = stop.properties;

    return `${line}-${direction}-${sequence};`
}

export function extractStops(route: Route): stopsByDirection {
    const allStops = route.features.filter(
        (feature): feature is Stop =>
            feature.geometry.type === "Point" &&
            typeof feature.properties?.name === "string" &&
            typeof feature.properties?.sequence === "number" &&
            typeof feature.properties?.line === "string" &&
            (
                feature.properties.direction === "hinfahrt" ||
                feature.properties.direction === "rueckfahrt"
            )
    );

    return {
        hinfahrt: allStops.filter(stop => stop.properties.direction === "hinfahrt").sort(bySequence),
        rueckfahrt: allStops.filter(stop => stop.properties.direction === "rueckfahrt").sort(bySequence)
    };
}

export function directionEnd(stops: Stop[]) {
    return stops.at(-1)?.properties.name ?? "Unknown";
}