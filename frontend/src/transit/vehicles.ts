import * as maplibregl from "maplibre-gl";
import metroBusUrl from "../assets/icons/logo-metro.svg";
import { useTransit } from "./store";
import { vehicleKey } from "./types";
import type { Positions } from "./types";


function scheduleStatus(delay: number | null): string {
    if (delay == null) {
        return "unknown";
    }

    if (delay > 60) {
        return "late";
    }

    if (delay < -60) {
        return "early";
    }

    return "on-time";
}

function createVehicleElement(id: string) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "vehicle-pin";

    button.setAttribute(
        "aria-label",
        `Vehicle ${id}`
    );

    const icon = document.createElement("img");

    icon.src = metroBusUrl;
    icon.className = "metrobus-icon";
    icon.alt = "";
    icon.draggable = false;

    button.appendChild(icon);

    button.addEventListener("click", (event) => {
        event.stopPropagation();

        useTransit.setState({
            selected: id,
            selectedStop: null,
        });
    });

    return button;
}

export function createVehicleMarkers(
    map: maplibregl.Map
) {
    const markers = new Map<string, maplibregl.Marker>();

    function update(
        frame: Positions,
        selected: string | null
    ) {
        const activeIds = new Set<string>();

        for (const feature of frame.features) {
            const properties = feature.properties;

            const id = vehicleKey(properties);

            const [lng, lat] = feature.geometry.coordinates;

            activeIds.add(id);

            let marker = markers.get(id);

            if (!marker) {
                const element = createVehicleElement(id);

                marker = new maplibregl.Marker({
                    element,
                    anchor: "center",
                })
                    .setLngLat([lng, lat])
                    .addTo(map);

                markers.set(id, marker);
            }

            marker.setLngLat([lng, lat]);

            const element = marker.getElement();

            element.classList.remove(
                "on-time",
                "late",
                "early",
                "unknown"
            );

            element.classList.add(
                scheduleStatus(properties.delay)
            );

            element.classList.toggle(
                "selected",
                selected === id
            );

            element.setAttribute(
                "aria-pressed",
                String(selected === id)
            );
        }

        // Remove vehicles that disappeared from the feed

        for (const [id, marker] of markers) {
            if (!activeIds.has(id)) {
                marker.remove();

                markers.delete(id);
            }
        }
    }

    function remove() {
        for (const marker of markers.values()) {
            marker.remove();
        }

        markers.clear();
    }

    return {
        update,
        remove,
    };
}