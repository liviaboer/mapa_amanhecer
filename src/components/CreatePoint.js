import { useMapEvents } from "react-leaflet";
import { useEffect } from "react";

function CreatePoint({ onAddPoint }) {
  const map = useMapEvents({
    dblclick(e) {
      const { lat, lng } = e.latlng;

      // Pergunta o nome do ponto
      const name = prompt("Digite o nome do ponto:", "Novo Ponto");
      if (!name) return; // cancela se o usuário não digitar nada

      const newPoint = { name, coords: [lat, lng] };

      // Adiciona ao estado do Map.jsx
      onAddPoint(newPoint);

      // Salva no localStorage
      const storedPoints = JSON.parse(localStorage.getItem("points")) || [];
      storedPoints.push(newPoint);
      localStorage.setItem("points", JSON.stringify(storedPoints));
    },
  });

  // Carrega os pontos salvos no localStorage ao montar o componente
  useEffect(() => {
    const storedPoints = JSON.parse(localStorage.getItem("points")) || [];
    storedPoints.forEach((p) => onAddPoint(p));
  }, [onAddPoint]);

  return null;
}

export default CreatePoint;



