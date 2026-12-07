// Free Disney API: https://disneyapi.dev
const BASE_URL = "https://api.disneyapi.dev/character";

// Search characters by name. The API returns one object when there is a
// single match and an array when there are several, so always return an array.
export async function searchCharacters(name, page = 1) {
  const url = `${BASE_URL}?name=${encodeURIComponent(name)}&page=${page}&pageSize=24`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Could not reach the Disney API");
  const json = await response.json();

  let characters = json.data;
  if (!characters) characters = [];
  if (!Array.isArray(characters)) characters = [characters];

  return {
    characters,
    hasNextPage: Boolean(json.info && json.info.nextPage),
  };
}
