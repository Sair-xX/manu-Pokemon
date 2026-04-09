import type { Pokemon } from '../types.ts';

interface Props {
  deletePokemon: (id: number) => void;
  pokemon: Pokemon;
}

export function FavoriteItem({ deletePokemon, pokemon }: Props) {
  return (
    <div className="border-2 border-yellow-300 p-4 text-center">
      <img src={pokemon.sprites.front_default} className="mx-auto w-24 h-24" />
      <p className="text-white text-xs mt-2 uppercase">{pokemon.name}</p>
      <button
        onClick={() => deletePokemon(pokemon.id)}
        className="mt-3 text-red-500 text-lg hover:text-yellow-300 transition-colors"
      >
        ★
      </button>
    </div>
  );
}
