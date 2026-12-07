import { useEffect, useState } from "react";
import Header from "./components/Header";
import Modal from "./components/Modal";
import CharacterCard from "./components/CharacterCard";
import CharacterDetails from "./components/CharacterDetails";
import { searchCharacters } from "./api";

const QUICK_PICKS = ["Mickey", "Elsa", "Simba", "Ariel", "Stitch", "Moana"];

function App() {
  const [query, setQuery] = useState("Mickey");
  const [input, setInput] = useState("");
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showWelcome, setShowWelcome] = useState(true); // pop-up on page load
  const [selected, setSelected] = useState(null); // character pop-up

  // Load characters from the API whenever the search or page changes
  useEffect(() => {
    setLoading(true);
    setError("");
    searchCharacters(query, page)
      .then((result) => {
        setCharacters((prev) => (page === 1 ? result.characters : [...prev, ...result.characters]));
        setHasNextPage(result.hasNextPage);
      })
      .catch(() => setError("Oops! The magic didn't work. Please try again."))
      .finally(() => setLoading(false));
  }, [query, page]);

  const runSearch = (name) => {
    if (!name.trim()) return;
    setQuery(name.trim());
    setPage(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(input);
  };

  return (
    <div className="app">
      <Header title="Disney Character Explorer" subtitle="Discover your favorite characters and where they appear!" />

      <main>
        <form className="search" onSubmit={handleSubmit}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search a character, e.g. Rapunzel"
          />
          <button type="submit">Search</button>
        </form>

        <div className="chips">
          {QUICK_PICKS.map((name) => (
            <button
              key={name}
              className={name === query ? "chip active" : "chip"}
              onClick={() => runSearch(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <p className="results-label">
          Results for <strong>“{query}”</strong>
        </p>

        {error && <p className="message">{error}</p>}
        {!loading && !error && characters.length === 0 && (
          <p className="message">No characters found. Try another name!</p>
        )}

        <div className="grid">
          {characters.map((character) => (
            <CharacterCard key={character._id} character={character} onSelect={setSelected} />
          ))}
        </div>

        {loading && <p className="message">Sprinkling pixie dust… ✨</p>}

        {hasNextPage && !loading && (
          <button className="load-more" onClick={() => setPage(page + 1)}>
            Load more
          </button>
        )}
      </main>

      {showWelcome && (
        <Modal title="Welcome, Dreamer!" onClose={() => setShowWelcome(false)}>
          <p className="modal-text">Theme: Disney Magic</p>
          <p className="muted">Search any character or tap a card to see their films and shows.</p>
        </Modal>
      )}

      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(null)}>
          <CharacterDetails character={selected} />
        </Modal>
      )}

      <footer className="footer">Data from the free Disney API (disneyapi.dev)</footer>
    </div>
  );
}

export default App;
