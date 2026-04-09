import { Route, BrowserRouter, Routes } from 'react-router-dom';
import { SearchPage } from './pages/SearchPage.tsx';
import { FavoritePage } from './pages/FavoritePage.tsx';
import { usePokemon } from './hooks/usePokemon.ts';

export function App() {
  const {
    text,
    pokemon,
    pokemonError,
    pokemonLoading,
    isFavorite,
    deletePokemon,
    fetchPokemon,
    favorites,
    setText,
    checkIsFavorited,
  } = usePokemon();

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <SearchPage
                text={text}
                setText={setText}
                fetchPokemon={() => fetchPokemon()}
                pokemon={pokemon}
                pokemonError={pokemonError}
                pokemonLoading={pokemonLoading}
                isFavorite={isFavorite}
                checkIsFavorited={checkIsFavorited}
              />
            }
          />
          <Route
            path="/Favorites"
            element={
              <FavoritePage
                favorites={favorites}
                deletePokemon={deletePokemon}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}
