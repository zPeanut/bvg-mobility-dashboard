import { useState } from "react";
import {Layers, PanelRightOpen} from "lucide-react";

import Header from "./modules/layout/header";
import Sidebar from "./modules/layout/sidebar/sidebar.tsx";
import TransitMap from "./modules/map/transit-map";
import { useTransit } from "./transit/store.ts";

export default function app() {
    const [open, setOpen] = useState(true);

    const status = useTransit( (state) => state.status );

    return (
        <div className="app">
            <Header status={status}/>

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