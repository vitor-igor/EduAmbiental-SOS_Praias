import { useEffect } from "react";
import {
    MapContainer,
    TileLayer,
    CircleMarker,
    Popup,
    useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Legenda
const MapLegend = () => {
    const map = useMap();

    useEffect(() => {
        const legend = L.control({ position: "bottomright" });

        legend.onAdd = () => {
            const div = L.DomUtil.create("div", "info legend");
            div.innerHTML = 
            `
                <div class="bg-white p-4 rounded-lg shadow-md">
                    <h4 class="font-poppins font-bold text-lg mb-2">Legenda</h4>
                    <div class="flex items-center mb-1">
                        <i class="w-4 h-4 rounded-full mr-2 bg-red-500"></i>
                        <span class="font-opensans">Imprópria</span>
                    </div>
                    <div class="flex items-center mb-1">
                        <i class="w-4 h-4 rounded-full mr-2 bg-yellow-400"></i>
                        <span class="font-opensans">Atenção</span>
                    </div>
                    <div class="flex items-center">
                        <i class="w-4 h-4 rounded-full mr-2 bg-green-500"></i>
                        <span class="font-opensans">Própria</span>
                    </div>
                </div>
            `;
            return div;
        };

        legend.addTo(map);

        return () => {
            legend.remove();
        };
    }, [map]);

    return null;
};

// Main
export default function Map({ praias }) {
    const position = [-7.12, -34.83];
    const zoom = 13;

    return (
        <MapContainer
            center={position}
            zoom={zoom}
            scrollWheelZoom={true}
            style={{
                height: "500px",
                width: "90%",
                borderRadius: "12px",
                zIndex: 0,
            }}
            className="z-0 justify-self-center mt-10"
        >
            <TileLayer
                attribution="© OpenStreetMap"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {praias.map((p, index) => {
                const cor =
                    p.status === "própria"
                        ? "green"
                        : p.status === "atenção"
                        ? "orange"
                        : "red";

                return (
                    <CircleMarker
                        key={index}
                        center={[p.lat, p.lng]}
                        pathOptions={{ color: cor }}
                        radius={50}
                    >
                        <Popup>
                            <b>{p.praia}</b>
                            <br />
                            Situação: {p.status}
                        </Popup>
                    </CircleMarker>
                );
            })}
            <MapLegend />
        </MapContainer>
    );
}
