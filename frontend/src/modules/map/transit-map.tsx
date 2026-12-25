import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import { connect } from "../../transit/feed";


maplibregl.setWorkerUrl(workerUrl);

export default function transitMap() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
            const element = container.current;

            if (!element) {
                return;
            }

            const map = new maplibregl.Map({
                container:  element,
                style:      "https://tiles.openfreemap.org/styles/positron",
                center:     [13.325, 52.512], // ernst-reuter-platz
                zoom:       16,
                minZoom:    6,
                maxZoom:    18
            });

            map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");

            const observer = new ResizeObserver(() => {
                map.resize();
            });
            observer.observe(element);

            let disconnect: () => void = () => {};

            map.once("load", () => {
                disconnect = connect(map);
            });

            return () => {
                disconnect();
                observer.disconnect();
                map.remove();
            };
        }, []);

    return (<div ref={container} className="map-container"></div>);
}

