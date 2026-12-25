import {ChevronDown, SlidersHorizontal} from "lucide-react";
import { useTransit } from "../../../transit/store.ts";
import { directionEnd, stopKey } from "../../../transit/stops.ts";
import type { Direction, Stop } from "../../../transit/types.ts";

function changeDirection(newDirection: Direction) {
    useTransit.setState({ direction: newDirection, selectedStop: null });
}

function selectStop(stop: Stop) {
    useTransit.setState({ selectedStop: stop, selected: null });
}

export default function StopList() {
    const stops = useTransit(state => state.stops);
    const direction = useTransit(state => state.direction);
    const selectedStop = useTransit(state => state.selectedStop);

    const currentStops = stops[direction];

    return (
      <div className="stop-list">

          <label className="direction-select">
              <SlidersHorizontal size={15}/>

              <select
                  aria-label="Stop direction"
                  value={direction}
                  onChange={event => changeDirection(event.target.value as Direction)}>

                  <option value="hinfahrt">
                      Towards {directionEnd(stops.hinfahrt)}
                  </option>

                  <option value="rueckfahrt">
                      Towards {directionEnd(stops.rueckfahrt)}
                  </option>
              </select>

              <ChevronDown size={14} />
          </label>

          <ol className="stop-list-items">
              {
                  currentStops.map(stop => (
                      <li key={stopKey(stop)} className="stop-item">
                          <button className="stop-row" aria-pressed={selectedStop != null && stopKey(selectedStop) === stopKey(stop)} onClick={() => selectStop(stop)}>

                              <span className="stop-dot"/>
                              <span className="stop-name">{stop.properties.name}</span>

                          </button>
                      </li>
                  ))
              }
          </ol>
      </div>
    );
}