"use client";

import { LeafletMap, TileLayer, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

export default function Map() {
  useEffect(() => {
    const map = new LeafletMap("map").setView([59.33704, 18.05956], 13);

    new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    return () => {
      map.remove();
    };
  }, []);

  return <div id="map" className="h-86 w-full"></div>;
}
