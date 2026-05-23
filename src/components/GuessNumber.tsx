import { useState } from "react";
import Section from "./Section";
import Input from "./Input";

export default function GuessNumber() {
  const [number, setNumber] = useState("");
  const [secret] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [result, setResult] = useState<{ text: string; status: "win" | "low" | "high" | "error" | null } | null>(null);

  const handleSearch = () => {
    const num = Number(number);
    if (!num || num < 1 || num > 100) return setResult({ text: "Введи число від 1 до 100", status: "error" });

    if (num === secret) setResult({ text: "Ви вгадали число", status: "win" });
    else if (num < secret) setResult({ text: "Занадто маленьке число", status: "low" });
    else setResult({ text: "Занадто велике число", status: "high" });
  };

  return (
    <Section title="Вгадай число комп’ютера (1–100)">
      <div className="flex flex-col items-center gap-4">
        <Input s={true} p="Введіть число" value={number} onChange={e => setNumber(e.target.value)} onSearch={handleSearch} />

        {result && (
          <div className={`text-lg font-semibold text-center mt-2 ${
            result.status === "win" ? "text-green-600" :
            result.status === "error" ? "text-gray-600" :
            "text-red-600"
          }`}>
            {result.text}
          </div>
        )}
      </div>
    </Section>
  );
}