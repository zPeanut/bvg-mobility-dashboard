import type { Feature, FeatureCollection, LineString, Point } from "geojson";

export type Route = FeatureCollection<LineString | Point>;

export type Direction = "hinfahrt" | "rueckfahrt";

export interface StopProperties {
    name:       string;
    line:       string;
    direction:  Direction;
    sequence:   number;
}

export type Stop = Feature<Point, StopProperties>;
export type stopsByDirection = Record<Direction, Stop[]>;

export interface vehicleProperties {
    id:             string | number;
    delay:          number | null;

    vehicle_id?:    string;
    trip_id?:       string;
    line?:          string;
    direction?:     string;
    destination?:   string;
    next_stop?:     string;

    passengers?:    number;
    timestamp?:     number;

    position_source?: | "observed" | "estimated" | "simulation";
}

export interface Positions extends FeatureCollection<Point, vehicleProperties> {
    metadata: {
        feed_timestamp: number;
        mode?:          string;
        line?:          string;
    };
}

export function vehicleKey(properties: vehicleProperties) {
    return (
        properties.vehicle_id ?? String(properties.id)
    );
}

export function delayLabel(seconds: number | null) {
    if (seconds == null) {
        return "Unknown";
    }

    if (Math.abs(seconds) <= 60) {
        return "On time";
    }

    return (
        (seconds > 0 ? "+" : "") + Math.round(seconds / 60) + " min"
    );
}
