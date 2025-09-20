function Ratings({ point }) {
  return (
    <div>
      <h2>Avaliações para {point.name}</h2>
      <input type="text" placeholder="Deixe sua avaliação..." />
      <select>
        <option value="5">⭐⭐⭐⭐⭐</option>
        <option value="4">⭐⭐⭐⭐</option>
        <option value="3">⭐⭐⭐</option>
        <option value="2">⭐⭐</option>
        <option value="1">⭐</option>
      </select>
      <button>POSTAR</button>
    </div>
  );
}

export default Ratings;
