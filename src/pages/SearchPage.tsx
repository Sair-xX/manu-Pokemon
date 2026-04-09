import { Pokemon } from '../components/Pokemon.tsx';
import { SearchBar } from '../components/SearchBar.tsx';
import type { Pokemon as PokemonType } from '../types.ts';
import { Link } from 'react-router-dom';

interface Props {
  text: string;
  setText: (value: string) => void;
  fetchPokemon: () => void;
  pokemon: PokemonType | null;
  pokemonError: string | null;
  pokemonLoading: boolean;
  isFavorite: (id: number) => void;
  checkIsFavorited: (id: number) => boolean;
}

export function SearchPage({
  text,
  setText,
  fetchPokemon,
  pokemon,
  pokemonError,
  pokemonLoading,
  isFavorite,
  checkIsFavorited,
}: Props) {
  return (
    <div className="min-h-screen bg-black text-yellow-300 font-['Press_Start_2P'] p-6">
      <h1 className="text-2xl text-center mb-8 text-red-500 tracking-widest">
        ポケモン図鑑
      </h1>
      <SearchBar text={text} setText={setText} fetchPokemon={fetchPokemon} />
      <Pokemon
        pokemon={pokemon}
        pokemonError={pokemonError}
        pokemonLoading={pokemonLoading}
        isFavorite={isFavorite}
        checkIsFavorited={checkIsFavorited}
      />
      <div className="mt-8 text-center">
        <Link
          to="/Favorites"
          className="text-green-400 text-xs border border-green-400 px-4 py-2 hover:bg-green-400 hover:text-black transition-colors"
        >
          ★ お気に入り一覧へ
        </Link>
      </div>
    </div>
  );
}
