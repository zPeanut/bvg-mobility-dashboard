import { useTransit } from "../../transit/store.ts";
import { delayLabel, vehicleKey } from "../../transit/types.ts";


export default function vehicleList() {

    const { frame, selected } = useTransit();

    if (!frame?.features.length) {
        return <p>No positions yet!</p>
    }

    return (
      <ul className="vehicle-list">
          {frame.features.map(
              ({ properties }) => {
                  const key = vehicleKey(properties);

                  return (
                      <li key={key}>
                          <button className="vehicle-row" aria-pressed={selected === key} onClick={() => useTransit.setState({selected: key, selectedStop: null})}>
                              <span>{properties.vehicle_id ?? "M45-" + key}</span>
                              <span className="vehicle-delay">{delayLabel(properties.delay)}</span>
                          </button>
                      </li>
                  );
              }
          )}
      </ul>
    );
}