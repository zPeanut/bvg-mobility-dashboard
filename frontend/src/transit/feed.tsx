import type { Map } from "maplibre-gl";

import {
    installLayers,
    publish,
} from "./layers";

import { useTransit } from "./store.ts";

import type {
    Positions,
    Route,
} from "./types.ts";

async function read<T>(
    path: string,
    signal: AbortSignal
): Promise<T> {
    const response = await fetch(path, {
        signal,
    });

    if (!response.ok) {
        throw new Error(
            path + " returned " + response.status
        );
    }

    return response.json();
}

export function connect(map: Map) {
    const controller =
        new AbortController();

    const signal = controller.signal;

    let unsubscribe: () => void = () => {};
    let stopFeed: () => void = () => {};

    async function start() {
        const route = await read<Route>(
            "/data/route.geojson",
            signal
        );

        if (signal.aborted) {
            return;
        }

        unsubscribe = installLayers(map, route);

        const initial =
            await read<Positions>(
                "/data/positions.geojson",
                signal
            );

        if (signal.aborted) {
            return;
        }

        publish(initial, "Simulation");

        // Motion goes here
    }

    start().catch((error) => {
        if (signal.aborted) {
            return;
        }

        console.error(error);

        useTransit.setState({
            status: "Data error",
        });
    });

    return () => {
        controller.abort();
        stopFeed();
        unsubscribe();
    };
}