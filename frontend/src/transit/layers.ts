import * as maplibregl from "maplibre-gl";
import { useTransit } from "./store";
import { createVehicleMarkers } from "./vehicles";
import { cssValue, cssNumber } from "./styles";
import { vehicleKey } from "./types";
import { createStopCard } from "./stop-card";
import { createBusCard } from "./bus-card";
import type { Positions, Route } from "./types";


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

export function installLayers(map: maplibregl.Map, route: Route) {
    // Register route source

    map.addSource("route", {
        type: "geojson",
        data: route,
    });

    // Draw route and stops

    drawRoute(map);
    drawStops(map);

    const stopCard = createStopCard();
    const dot = document.createElement("span");
    dot.className = "chosen-stop";
    const stopMarker = new maplibregl.Marker({ element: dot });

    const stopPopup = new maplibregl.Popup({
        offset: 20,
        maxWidth: "min(280px, 85vw)",
        className: "stop-popup",
        closeOnClick: false,
    });

    stopPopup.setDOMContent(stopCard.element);
    stopPopup.on("close", () => {
        useTransit.setState({
            selectedStop: null,
        });
    });

    // Initialize vehicle markers

    const vehicles = createVehicleMarkers(map);

    // Initialize popup

    const popup = new maplibregl.Popup({
        offset: 20,
        className: "bus-popup",
        maxWidth: "min(280px, 85vw)",
        closeOnClick: false,
    });

    const card = createBusCard();
    popup.setDOMContent(card.element);

    popup.on("close", () => { useTransit.setState({ selected: null }) });

    // Subscribe to vehicle updates

    const unsubscribe = useTransit.subscribe(
        ({ frame, selected }, previous) => {
            if (!frame) return;

            vehicles.update(frame, selected);

            const match = frame.features.find((feature) => vehicleKey(feature.properties) === selected);

            if (!match) {
                if (popup.isOpen()) {
                    popup.remove();
                }

                return;
            }

            const [lng, lat] = match.geometry.coordinates;

            card.update(match.properties);
            popup.setLngLat([lng, lat]);

            if (!popup.isOpen()) {
                popup.addTo(map);
            }

            if (selected !== previous.selected) {
                map.panTo([lng, lat]);
            }
        }
    );

    const unsubscribeStops = useTransit.subscribe(
        ({ selectedStop }, previous) => {

            if (selectedStop === previous.selectedStop) return;


            if (!selectedStop) {
                stopMarker.remove();
                if (stopPopup.isOpen()) {
                    stopPopup.remove();
                }

                return;
            }

            const [lng, lat] = selectedStop.geometry.coordinates;

            stopCard.update(selectedStop);
            stopMarker.setLngLat([lng, lat]).addTo(map);

            map.flyTo({
                center: [lng, lat],
                zoom: Math.max(map.getZoom(), 16),
                minZoom: 14,
                speed: 3
            });

            stopPopup.setLngLat([lng, lat]);

            if (!stopPopup.isOpen()) {
                stopPopup.addTo(map);
            }
        }
    );

    map.on("click", "stops", event => {

        const properties = event.features?.[0]?.properties;

        if (!properties) return;

        const direction: unknown = properties.direction;
        if (direction !== "hinfahrt" && direction !== "rueckfahrt") return;


        const { stops } = useTransit.getState();

        const stop = stops[direction].find(item => item.properties.sequence === Number(properties.sequence));

        if (!stop) return;


        useTransit.setState({
            selectedStop: stop,
            selected: null,
            direction,
        });
    });

    map.on("mouseenter", "stops", () => {
        map.getCanvas().style.cursor = "pointer";
    });

    map.on("mouseleave", "stops", () => {
        map.getCanvas().style.cursor = "";
    });

    // Cleanup

    return () => {
        unsubscribe();

        unsubscribeStops();

        vehicles.remove();

        popup.remove();

        stopPopup.remove();
        stopMarker.remove();
        stopCard.destroy();
    };
}



export function publish(frame: Positions, status: string) {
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
