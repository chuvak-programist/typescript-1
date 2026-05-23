import Btn from "./Btn"

export default function Input({
  s = false,
  value,
  p,
  onChange,
  onSearch,
}: {
  s?: boolean;
  value: string;
  p?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch?: () => void;
}) {
  return (
    <div className="flex items-center w-1/2 max-w-md  focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-300 rounded-xl">
      <input
        type="text"
        value={value}
        onChange={onChange}
        className={`w-full px-5 py-3  h-full`}
        placeholder={p}
      />

      {s && <Btn onClick={onSearch} v="🔍" s="!rounded-r-xl !rounded-l-none !m-0 !h-full" />}
    </div>
  );
}