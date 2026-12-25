import { create } from "zustand";
import type { Positions, Stop, Direction, stopsByDirection } from "./types.ts";


interface transitState {
    frame:          Positions | null;
    selected:       string | null;
    selectedStop:   Stop | null;
    status:         string;
    direction:      Direction;
    stops:          stopsByDirection;
}

export const useTransit = create<transitState>(
    () => ({
        frame:          null,
        selected:       null,
        selectedStop:   null,
        status:         "Loading",
        direction:      "hinfahrt",
        stops:          { hinfahrt: [], rueckfahrt: [] }
    })
);

