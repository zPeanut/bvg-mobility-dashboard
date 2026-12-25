import logo from "../assets/icons/logo-metro.svg";
import { delayLabel, type vehicleProperties } from "./types";

export function createBusCard() {
    const element = document.createElement("section");
    const heading = document.createElement("div");
    heading.className = "bus-heading";

    const icon = new Image();
    icon.src = logo;
    icon.alt = "";

    const name = document.createElement("span");
    heading.append(icon, name);

    const towards = document.createElement("p");
    towards.className = "bus-towards";

    const destination = document.createElement("strong");
    towards.append("Towards ", destination);

    const details = document.createElement("dl");
    details.className = "bus-details";

    element.append(heading, towards, details);

    function row(label: string) {
        const term = document.createElement("dt");
        term.textContent = label;
        const value = document.createElement("dd");
        details.append(term, value);
        return value;
    }

    const next = row("Next stop");
    const onboard = row("On board");
    const schedule = row("Schedule");

    function update(bus: vehicleProperties) {
        name.textContent = bus.vehicle_id ?? "M45-" + bus.id;
        destination.textContent = bus.destination ?? "Unknown";
        next.textContent = bus.next_stop ?? "Unknown";
        onboard.textContent = bus.passengers == null ? "Unknown" : bus.passengers + (bus.passengers === 1 ? " passenger" : " passengers");
        schedule.textContent = delayLabel(bus.delay);
        schedule.className = bus.delay == null ? "" : bus.delay > 60 ? "late" : bus.delay < -60 ? "early" : "on-time";
    }

    return { element, update };
}
