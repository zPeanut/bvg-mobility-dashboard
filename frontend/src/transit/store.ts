import { create } from "zustand";
import type { Positions } from "./types.ts";


interface transitState {
    frame:      Positions | null;
    selected:   string | null;
    status:     string;
}

export const useTransit = create<transitState>(
    () => ({
        frame:      null,
        selected:   null,
        status:     "Loading",
    })
);

