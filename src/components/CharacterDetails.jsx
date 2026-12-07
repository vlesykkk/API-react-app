// The list of films, shows, etc. shown inside the pop-up for one character
const Section = ({ label, items }) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="detail-section">
      <h4>{label}</h4>
      <ul>
        {items.slice(0, 6).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

const CharacterDetails = ({ character }) => {
  const lists = ["films", "shortFilms", "tvShows", "videoGames", "parkAttractions"];
  const hasInfo = lists.some((key) => character[key]?.length > 0);

  return (
    <div className="details">
      {character.imageUrl && <img src={character.imageUrl} alt={character.name} />}
      <Section label="🎬 Films" items={character.films} />
      <Section label="📽️ Short Films" items={character.shortFilms} />
      <Section label="📺 TV Shows" items={character.tvShows} />
      <Section label="🎮 Video Games" items={character.videoGames} />
      <Section label="🎢 Park Attractions" items={character.parkAttractions} />
      {!hasInfo && <p className="muted">No extra info for this character yet.</p>}
      {character.sourceUrl && (
        <a href={character.sourceUrl} target="_blank" rel="noopener noreferrer">
          Read more on the Disney Wiki
        </a>
      )}
    </div>
  );
};

export default CharacterDetails;
