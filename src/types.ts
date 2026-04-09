//typesはネストが深いから型を内側から作っていく
//インターフェイスの命名だけど、外側が配列nのときは結構配列のインターフェイス名からsを取ったインターフェイス名になることが多いのかも
export interface Type {
  type: { name: string };
}
export type Types = Type[];

//statsもネストが深いからインターフェイス作成した方がスムーズにいきそう
export interface Stat {
  base_stat: number;
  stat: { name: string };
}

export type Stats = Stat[];

//APIのデータ型を決定する
export interface Pokemon {
  id: number;
  name: string;
  sprites: { front_default: string };
  types: Types;
  stats: Stats;
}
