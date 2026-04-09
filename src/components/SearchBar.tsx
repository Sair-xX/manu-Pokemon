interface Props {
  text: string;
  fetchPokemon: () => void;
  setText: (value: string) => void;
}

export function SearchBar({ text, fetchPokemon, setText }: Props) {
  return (
    <div className="flex gap-2 mb-6">
      <input
        placeholder="図鑑番号を入力..."
        onChange={(e) => setText(e.target.value)}
        value={text}
        className="flex-1 bg-black border-2 border-yellow-300 text-yellow-300 font-['Press_Start_2P'] text-xs p-2 outline-none focus:border-red-500"
      />
      <button
        onClick={fetchPokemon}
        className="bg-red-600 text-white font-['Press_Start_2P'] text-xs px-4 py-2 border-2 border-red-400 hover:bg-red-400 transition-colors"
      >
        けんさく
      </button>
    </div>
  );
}
