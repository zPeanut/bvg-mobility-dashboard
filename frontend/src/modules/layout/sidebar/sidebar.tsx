import { PanelRightClose } from "lucide-react";
import VehicleList from "../../vehicles/vehicle-list.tsx";
import MetroBusIcon from "../../icons/metrobus.tsx";


export default function sidebar({ onClose }: { onClose: () => void }) {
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

          {/* Vehicle section */}

          <section className = "sidebar-section">
              <div className="sidebar-section-header">
                <h3 className="sidebar-section">Vehicles</h3>
              </div>
          </section>

          <VehicleList/>

      </aside>
    );
}
