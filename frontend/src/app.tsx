import { useState } from "react";
import {Layers, PanelRightOpen} from "lucide-react";

import Header from "./modules/layout/header.tsx";
import Sidebar from "./modules/layout/sidebar.tsx";
import TransitMap from "./modules/map/transit-map.tsx";

export default function app() {
    const [open, setOpen] = useState(true);

    return (
        <div className="app">
            <Header status="Simulation"/>

            <main className="app-main">
                <div className = "map-wrapper">
                    <TransitMap/>

                    {
                        !open && (
                            <button onClick={() => setOpen(true)} className = "map-sidebar-toggle">
                                <Layers size={18}/> Line overview <PanelRightOpen size={16}/>
                            </button>
                        )
                    }
                </div>

                {
                    open && (
                        <Sidebar onClose = {() => setOpen(false)}/>
                    )
                }
            </main>
        </div>
    );
}