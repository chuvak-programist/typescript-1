import { useState, ChangeEvent } from "react";
import Section from "./Section";
import Input from "./Input";

export default function TimeCalc() {
  const [unixTime, setUnixTime] = useState<string>("");
  const [result, setResult] = useState<string | null>(null);

  const handleSearch = () => {
    if (!unixTime) return;

    const timestamp = Number(unixTime) * 1000; 
    if (isNaN(timestamp)) {
      setResult("Будь ласка, введіть коректне число");
      return;
    }

    const now = new Date();
    const diffSeconds = Math.floor((now.getTime() - timestamp) / 1000);

    if (diffSeconds < 0) {
      setResult("Цей час ще не настав");
      return;
    }

    const days = Math.floor(diffSeconds / (24 * 3600));
    const hours = Math.floor((diffSeconds % (24 * 3600)) / 3600);
    const minutes = Math.floor((diffSeconds % 3600) / 60);
    const seconds = diffSeconds % 60;

    const formatted = `${days} днів, ${String(hours)} годин, ${String(minutes)} хвилин та ${String(seconds)} секунд до сьогодення`;

    setResult(formatted);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUnixTime(e.target.value);
  };

  return (
    <Section title="Дні до сьогоднення">
      <div className="flex flex-col items-center justify-center gap-4">
        <Input
          s={true}
          p="Введіть секунди від епохи UNIX"
          value={unixTime}
          onChange={handleChange}
          onSearch={handleSearch}
        />

        {result && (
          <div className="text-sm font-semibold text-gray-600">{result}</div>
        )}
      </div>
    </Section>
  );
}