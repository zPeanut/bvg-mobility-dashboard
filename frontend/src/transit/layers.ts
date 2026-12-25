import * as maplibregl from "maplibre-gl";

import { useTransit } from "./store";

import { createVehicleMarkers } from "./vehicles";

import {
    cssValue,
    cssNumber,
} from "./styles";

import {
    delayLabel,
    vehicleKey,
} from "./types";

import type {
    Positions,
    Route,
} from "./types";

function drawRoute(map: maplibregl.Map) {
    map.addLayer({
        id: "route-outline",
        source: "route",
        type: "line",

        filter: [
            "==",
            ["geometry-type"],
            "LineString",
        ],

        layout: {
            "line-cap": "round",
            "line-join": "round",
        },

        paint: {
            "line-color": cssValue("route-outline-color"),
            "line-width": cssNumber("route-outline-width"),
        },
    });

    map.addLayer({
        id: "route-line",
        source: "route",
        type: "line",

        filter: [
            "==",
            ["geometry-type"],
            "LineString",
        ],

        layout: {
            "line-cap": "round",
            "line-join": "round",
        },

        paint: {
            "line-color": cssValue("route-color"),
            "line-width": cssNumber("route-width"),
        },
    });
}

function drawStops(map: maplibregl.Map) {
    map.addLayer({
        id: "stops",
        source: "route",
        type: "circle",

        filter: [
            "==",
            ["geometry-type"],
            "Point",
        ],

        paint: {
            "circle-radius": cssNumber("stop-radius"),

            "circle-color": cssValue("stop-color"),

            "circle-stroke-color": cssValue("stop-border-color"),

            "circle-stroke-width": cssNumber("stop-border-width"),
        },
    });
}

export function installLayers(
    map: maplibregl.Map,
    route: Route
) {
    // Register route source

    map.addSource("route", {
        type: "geojson",
        data: route,
    });

    // Draw route and stops

    drawRoute(map);

    drawStops(map);

    // Initialize vehicle markers

    const vehicles = createVehicleMarkers(map);

    // Initialize popup

    const popup = new maplibregl.Popup({
        offset: 18,
        closeOnClick: false,
    });

    popup.on("close", () => {
        useTransit.setState({
            selected: null,
        });
    });

    // Subscribe to vehicle updates

    const unsubscribe = useTransit.subscribe(
        ({ frame, selected }, previous) => {
            if (!frame) return;

            vehicles.update(frame, selected);

            const match = frame.features.find(
                (feature) =>
                    vehicleKey(feature.properties) === selected
            );

            if (!match) {
                if (popup.isOpen()) {
                    popup.remove();
                }

                return;
            }

            const [lng, lat] = match.geometry.coordinates;

            const properties = match.properties;

            const name =
                properties.vehicle_id ?? "M45-" + selected;

            popup
                .setLngLat([lng, lat])
                .setText(
                    name + " · " + delayLabel(properties.delay)
                );

            if (!popup.isOpen()) {
                popup.addTo(map);
            }

            if (selected !== previous.selected) {
                map.panTo([lng, lat]);
            }
        }
    );

    // Cleanup

    return () => {
        unsubscribe();

        vehicles.remove();

        popup.remove();
    };
}

export function publish(
    frame: Positions,
    status: string
) {
    const features = frame.features.filter(
        ({ geometry }) => {
            const [lng, lat] = geometry.coordinates;

            return (
                Number.isFinite(lng) &&
                Number.isFinite(lat) &&
                Math.abs(lng) <= 180 &&
                Math.abs(lat) <= 90 &&
                !(lng === 0 && lat === 0)
            );
        }
    );

    useTransit.setState({
        frame: {
            ...frame,
            features,
        },
        status,
    });
}