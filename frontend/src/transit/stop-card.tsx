import { MapPin } from "lucide-react";
import { createRoot } from "react-dom/client";
import { directionEnd } from "./stops";
import { useTransit } from "./store";
import type { Stop } from "./types";

export function createStopCard() {
    const element = document.createElement("section");
    element.setAttribute("aria-label", "Stop details");
    const pin = document.createElement("span");
    pin.className = "stop-pin";
    const root = createRoot(pin);
    root.render(<MapPin size={20} aria-hidden="true" />);

    const heading = document.createElement("div");
    heading.className = "stop-heading";
    const title = document.createElement("div");
    const line = document.createElement("small");
    const name = document.createElement("h3");
    title.append(line, name);
    heading.append(pin, title);
    const detail = document.createElement("div");
    detail.className = "stop-detail";
    element.append(heading, detail);

    function update(stop: Stop) {
        const props = stop.properties;
        const destination = directionEnd(useTransit.getState().stops[props.direction]);
        line.textContent = props.line + " stop";
        name.textContent = props.name;
        detail.textContent = "Stop " + props.sequence + " toward " + destination;
    }

    return { element, update, destroy: () => queueMicrotask(() => root.unmount()) };
}
