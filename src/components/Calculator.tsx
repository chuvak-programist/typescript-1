import { useState } from "react";
import Section from "./Section";
import Btn from "./Btn"

export default function Calculator() {
  const [display, setDisplay] = useState("");

  const handleClick = (value: string) => setDisplay(prev => prev + value);
  const handleClear = () => setDisplay("");
  const handleCalculate = () => {
    try {
      const result = eval(display);
      setDisplay(String(result));
    } catch {
      setDisplay("Помилка");
    }
  };

  return (
    <Section title="Калькулятор">
      <div className="flex flex-col items-center gap-4">
        <input type="text" readOnly value={display} className="w-64 text-right p-3 border rounded-xl text-lg bg-white" />

        <div className="flex flex-wrap w-64 justify-center">
          {["7","8","9","4","5","6","1","2","3","0","."].map(num => (
            <Btn k={num} onClick={() => handleClick(num)} v={num}/>
          ))}
          {["+","-","*","/"].map(op => (
            <Btn k={op} onClick={() => handleClick(op)} v={op}/>
          ))}
          <Btn v="C" onClick={handleClear} />
          <Btn v="=" onClick={handleCalculate} />
        </div>
      </div>
    </Section>
  );
}