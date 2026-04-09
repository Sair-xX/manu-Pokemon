import { Link } from 'react-router-dom';
import type { Pokemon } from '../types';
import { FavoriteItem } from '../components/FavoriteItem';

interface Props {
  favorites: Pokemon[];
  deletePokemon: (id: number) => void;
}

export function FavoritePage({ favorites, deletePokemon }: Props) {
  return (
    <div className="min-h-screen bg-black text-yellow-300 font-['Press_Start_2P'] p-6">
      <h1 className="text-2xl text-center mb-8 text-red-500 tracking-widest">
        ★ お気に入り
      </h1>
      {favorites.length === 0 ? (
        <p className="text-xs text-center text-gray-500 mt-12">
          まだ登録されていません
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {favorites.map((pokemon) => (
            <FavoriteItem
              key={pokemon.id}
              pokemon={pokemon}
              deletePokemon={deletePokemon}
            />
          ))}
        </div>
      )}
      <div className="mt-8 text-center">
        <Link
          to="/"
          className="text-green-400 text-xs border border-green-400 px-4 py-2 hover:bg-green-400 hover:text-black transition-colors"
        >
          ← ポケモンを探す
        </Link>
      </div>
    </div>
  );
}
