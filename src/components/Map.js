import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import CreatePoint from "./CreatePoint";

// Ícone customizado para usuário e pontos
const customIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/149/149060.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Botão localização
function LocateButton({ setUserLocation }) {
  const map = useMap();
  const handleClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setUserLocation([latitude, longitude]);
          map.flyTo([latitude, longitude], 15, { animate: true });
        },
        () => alert("Não foi possível obter sua localização.")
      );
    }
  };
  return (
    <button
      onClick={handleClick}
      style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        zIndex: 1000,
        background: "#3CBC81",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        padding: "8px 12px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      📍 Minha localização
    </button>
  );
}

// Componente Ratings
function Ratings({ point }) {
  return (
    <div>
      <h2>Avaliações para {point.name}</h2>
      <input type="text" placeholder="Deixe sua avaliação..." style={{ width: "100%", marginBottom: "5px" }} />
      <select style={{ width: "100%", marginBottom: "5px" }}>
        <option value="5">⭐⭐⭐⭐⭐</option>
        <option value="4">⭐⭐⭐⭐</option>
        <option value="3">⭐⭐⭐</option>
        <option value="2">⭐⭐</option>
        <option value="1">⭐</option>
      </select>
      <button style={{ width: "100%" }}>POSTAR</button>
    </div>
  );
}

function Map() {
  const [userLocation, setUserLocation] = useState(null);
  const [points, setPoints] = useState([]);
  const [selectedPoint, setSelectedPoint] = useState(null);

  // Localização inicial
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setUserLocation([latitude, longitude]);
        },
        () => console.log("Não foi possível obter localização inicial")
      );
    }
  }, []);

  const handleAddPoint = (point) => setPoints((prev) => [...prev, point]);

  return (
    <div style={{ position: "relative" }}>
      <h1>ecoRefil</h1>

      {userLocation ? (
        <MapContainer
          center={userLocation}
          zoom={15}
          style={{ height: "500px", width: "100%" }}
          doubleClickZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Usuário */}
          <Marker position={userLocation} icon={customIcon} />

          <LocateButton setUserLocation={setUserLocation} />

          {/* Pontos */}
          {points.map((p, i) => (
            <Marker
              key={i}
              position={p.coords}
              icon={customIcon}
              eventHandlers={{
                click: () => setSelectedPoint(p),
              }}
            />
          ))}

          {/* Criar novos pontos */}
          <CreatePoint onAddPoint={handleAddPoint} />
        </MapContainer>
      ) : (
        <p>Carregando mapa...</p>
      )}

      {/* Painel de avaliação */}
      {selectedPoint && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#fff",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            zIndex: 1000,
            width: "300px",
          }}
        >
          <Ratings point={selectedPoint} />
          <button
            onClick={() => setSelectedPoint(null)}
            style={{ marginTop: "10px", width: "100%", cursor: "pointer" }}
          >
            Fechar
          </button>
        </div>
      )}
    </div>
  );
}

export default Map;

