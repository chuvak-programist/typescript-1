export default function Btn({
  v,
  onClick,
  k,
  s
}: {
  v: string;
  onClick: () => void;
  k?: string;
  s?: string;
}): void {
	return <button key={k} onClick={onClick} className={"px-5 py-3 m-1 bg-black text-white rounded-xl font-medium hover:bg-gray-800 active:scale-95 transition " + s}>
         {v}
    </button>
}