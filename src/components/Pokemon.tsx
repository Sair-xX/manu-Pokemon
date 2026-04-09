import type { Pokemon } from '../types.ts';

interface Props {
  pokemon: Pokemon | null;
  pokemonError: string | null;
  pokemonLoading: boolean;
  isFavorite: (id: number) => void;
  checkIsFavorited: (id: number) => boolean;
}

export function Pokemon({
  pokemon,
  pokemonError,
  pokemonLoading,
  isFavorite,
  checkIsFavorited,
}: Props) {
  if (!pokemon) return null;
  const isFavoritedFlag = checkIsFavorited(pokemon.id);

  if (pokemonLoading) {
    return (
      <p className="text-green-400 text-xs animate-pulse text-center mt-6">
        ロード中...
      </p>
    );
  }

  if (pokemonError) {
    return (
      <p className="text-red-500 text-xs text-center mt-6">{pokemonError}</p>
    );
  }

  return (
    <div className="border-2 border-yellow-300 p-6 mt-6 text-center">
      <img
        src={pokemon.sprites.front_default}
        className="mx-auto w-32 h-32 image-pixelated"
      />
      <p className="text-white text-sm mt-4 uppercase">{pokemon.name}</p>
      <p className="text-blue-400 text-xs mt-2">{pokemon.types[0].type.name}</p>
      <p className="text-green-400 text-xs mt-2">
        HP: {pokemon.stats[0].base_stat}
      </p>
      <button
        onClick={() => isFavorite(pokemon.id)}
        className="mt-4 text-yellow-300 text-xl hover:text-red-500 transition-colors"
      >
        {isFavoritedFlag ? '★' : '☆'}
      </button>
    </div>
  );
}
