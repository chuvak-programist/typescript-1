import { useState } from "react";
import Section from "./Section";
import Input from "./Input";

export default function BornYear() {
  const [year, setYear] = useState("");
  const [result, setResult] = useState<{
    text: string;
    isLeap: boolean | null;
  } | null>(null);

  const isLeapYear = (y: number) => {
    return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  };

  const handleSearch = () => {
    const num = Number(year);

    if (!num || year.length !== 4) {
      setResult({
        text: "Введи правильний рік (4 цифри)",
        isLeap: null,
      });
      return;
    }

    if (isLeapYear(num)) {
      setResult({
        text: "Ти народився у високосний рік",
        isLeap: true,
      });
    } else {
      setResult({
        text: "Ти народився НЕ у високосний рік",
        isLeap: false,
      });
    }
  };

  return (
    <Section title="Перевір в який рік ти народився">
      <div className="flex flex-row items-center justify-center gap-4">
        <Input
          s={true}
          p="Введіть рік народження"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          onSearch={handleSearch}
        />

        {result && (
          <div
            className={`text-sm font-semibold ${
              result.isLeap === true
                ? "text-green-600"
                : result.isLeap === false
                ? "text-red-600"
                : "text-gray-600"
            }`}
          >
            {result.text}
          </div>
        )}
      </div>
    </Section>
  );
}