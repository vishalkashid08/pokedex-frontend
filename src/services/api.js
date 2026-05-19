const BASE_URL = "http://localhost:8080/api/pokemon";

export const fetchPokemon = async (name) => {
  const response = await fetch(`${BASE_URL}/${name}`);

  if (!response.ok) {
    throw new Error("Pokemon not found");
  }

  return await response.json();
};