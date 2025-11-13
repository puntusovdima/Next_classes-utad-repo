import Link from "next/link";

async function loadPokemonList() {
  const result = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  const data = result.json();
  return data.results; // ??? This should be an array of { name, url }
}

export default async function PokemonListPage() {
  const pokemonList = await loadPokemonList();

  return (
    <div className="bg-rose-200 p-4 m-3 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Pokemon List</h1>
      <ul>
        {pokemonList.map((pokemon) => (
          <li
            key={pokemon.name}
            className="mb-2 p-2 bg-white rounded shadow-sm hover:bg-gray-100"
          >
            {/*
                            This link will match the [name] page we are creating next.
                            href={`/pokemon/bulbasaur`}
                            */}
            <Link
              href={`/pokemon/${pokemon.name}`}
              className="text-blue-600 hover:underline capitalize"
            >
              {pokemon.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
