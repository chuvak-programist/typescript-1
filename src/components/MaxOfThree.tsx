import { useState } from "react";
import Section from "./Section";
import Input from "./Input";
import Btn from "./Btn"

export default function MaxOfThree() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState<number | null>(null);

  const handleCalculate = () => {
    const n1 = Number(num1);
    const n2 = Number(num2);
    const n3 = Number(num3);

    if ([n1, n2, n3].some((n) => isNaN(n))) {
      setResult(null);
      return;
    }

    setResult(Math.max(n1, n2, n3));
  };

  return (
    <Section title="Введіть три числа та знайдіть найбільше">
      <div className="flex flex-col gap-4 items-center">
        <div className="flex gap-2">
          <Input s={false} p="Число 1" value={num1} onChange={(e) => setNum1(e.target.value)} />
          <Input s={false} p="Число 2" value={num2} onChange={(e) => setNum2(e.target.value)} />
          <Input s={false} p="Число 3" value={num3} onChange={(e) => setNum3(e.target.value)} />
        </div>

        <Btn onClick={handleCalculate} v="Визначити"/>

        {result !== null && (
          <div className="text-lg font-bold text-green-600">
            Найбільше число: {result}
          </div>
        )}
      </div>
    </Section>
  );
}