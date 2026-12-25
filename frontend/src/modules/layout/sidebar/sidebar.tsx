import { PanelRightClose } from "lucide-react";
import VehicleList from "../../vehicles/vehicle-list.tsx";
import MetroBusIcon from "../../icons/metrobus.tsx";
import { useState } from "react";
import StopList from "./stop-list.tsx";
import {useTransit} from "../../../transit/store.ts";


export default function Sidebar({ onClose }: { onClose: () => void }) {

    const [tab, setTab] = useState<"vehicles" | "stops">("vehicles");

    const stopCount = useTransit(state => state.stops[state.direction].length);

    return(
      <aside className="sidebar">

          {/* Sidebar header */}

          <div className="sidebar-header">
              <h2 className="sidebar-title">
                  Line overview
              </h2>

              <button className="icon-button" onClick={onClose} aria-label="Close sidebar">
                  <PanelRightClose size={20} />
              </button>
          </div>

          {/* Line information card */}

          <section className="line-card">
              <div className="line-card-header">
                  <div className="line-identity">
                      <MetroBusIcon /> {/* this will later be dynamic */}
                      <h3 className="line-number">M45</h3>
                      <span className="line-type">MetroBus</span>
                  </div>
              </div>

              <div className="line-route">
                  <div className="line-station line-station-start">
                      <span className="station-dot"/>
                      <span className="station-name">Spandau Johannesstift</span>
                  </div>

                  <div className="line-station line-station-end">
                      <span className="station-dot"/>
                      <span className="station-name">Hertzallee</span>
                      <span className="station-via">{" "}via S+U Zoologischer Garten</span>
                  </div>
              </div>
          </section>

          {/* Line statistics */}

          <div className="line-statistics">
              <div className="line-statistic">
                  <span className="statistic-label">Stops</span>
                  <span className="statistic-value">{stopCount}</span>
              </div>
          </div>

          {/* Line information tabs */}

          <section className="sidebar-section">

              <div className="sidebar-tabs" role="group" aria-label="Line information">

                  <button className="sidebar-tab" aria-pressed={tab === "vehicles"} onClick={() => setTab("vehicles")}>
                      Vehicles
                  </button>

                  <button className="sidebar-tab" aria-pressed={tab === "stops"} onClick={() => setTab("stops")}>
                      Stops
                  </button>

              </div>

              {/* Active list */}

              {tab === "vehicles" ? (
                  <VehicleList />
              ) : (
                  <StopList />
              )}

          </section>

      </aside>
    );
}
