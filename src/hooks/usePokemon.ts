import type { Pokemon } from '../types.ts';
import { useState } from 'react';

export function usePokemon() {
  const [text, setText] = useState<string>('');
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [pokemonError, setPokemonError] = useState<string | null>(null);
  const [pokemonLoading, setPokemonLoading] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<Pokemon[]>([]);

  //APIを叩く処理の記述
  //今回は、ボタン押すたびに叩くからイベントハンドラ
  //引数として、ポケモンの図鑑番号{text}に入力された値を受け取る
  //APIからの戻り値には型アサーション使うことは知っていたけど、どこで使うのかわからなかった
  function fetchPokemon(): void {
    setPokemonLoading(true);
    fetch(`https://pokeapi.co/api/v2/pokemon/${text}`)
      .then((res) => res.json())
      .then((json) => setPokemon(json as Pokemon))
      .catch(() => setPokemonError('ポケモンが見つかりません'))
      .finally(() => setPokemonLoading(false));
  }

  //お気に入り登録する関数
  //今回もボタンクリックで発動するからイベントハンドラで行う
  function resignPokemon(): void {
    if (!pokemon) return;
    setFavorites([...favorites, pokemon]);
  }
  //favorites配列のうち、idが現在のpokemonステートのidと一致しているものを削除する、ふるい落としだから.filter()使えそう
  function deletePokemon(id: number): void {
    setFavorites(favorites.filter((f) => f.id !== id));
  }

  //同じボタンで削除と登録を管理するから、条件分岐いるかも
  function isFavorite(id: number): void {
    if (!pokemon) return;
    if (favorites.some((f) => f.id === id)) {
      deletePokemon(id);
    } else {
      resignPokemon();
    }
  }

  function checkIsFavorited(id: number): boolean {
    return favorites.some((f) => f.id === id);
  }

  return {
    text,
    pokemon,
    pokemonError,
    pokemonLoading,
    isFavorite,
    resignPokemon,
    deletePokemon,
    fetchPokemon,
    favorites,
    setText,
    checkIsFavorited,
  };
}
