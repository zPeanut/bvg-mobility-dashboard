import { PanelRightClose } from "lucide-react";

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
                  <h3 className="line-number">M45</h3>  {/* this will later be dynamic */}
                  <span className="line-type">MetroBus</span>
              </div>

              <p className="line-route">
                  Johannesstift → Hertzallee
              </p>
          </section>

          {/* Vehicle section */}

          <section className = "sidebar-section">
              <div className="sidebar-section-header">
                <h3 className="sidebar-section">Vehicles</h3>
              </div>
          </section>

      </aside>
    );
}
