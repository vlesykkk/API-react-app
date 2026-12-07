const PLACEHOLDER = "https://placehold.co/300x300?text=No+Image";

const CharacterCard = ({ character, onSelect }) => {
  const firstFilm = character.films?.[0] || character.tvShows?.[0] || "Disney character";

  return (
    <div className="card" onClick={() => onSelect(character)}>
      <img
        src={character.imageUrl || PLACEHOLDER}
        alt={character.name}
        onError={(e) => (e.target.src = PLACEHOLDER)}
      />
      <h3>{character.name}</h3>
      <p>{firstFilm}</p>
    </div>
  );
};

export default CharacterCard;
