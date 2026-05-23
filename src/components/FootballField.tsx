import { useState } from "react";
import Section from "./Section";

export default function FootballField() {
  const [ballPos, setBallPos] = useState<{ top: number; left: number }>({ top: 50, left: 50 });

  const handleFieldClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBallPos({ top: y, left: x });
  };

  return (
    <Section title="Футбол">
      <div className="flex flex-col items-center gap-4">
        <div
          className="relative w-full h-50 bg-green-500 border-2 rounded-xl cursor-pointer"
          onClick={handleFieldClick}
        >
          <div
            className="absolute border-2 w-6 h-6 bg-white rounded-full transition-all duration-1500"
            style={{
              top: ballPos.top,
              left: ballPos.left,
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>
      </div>
    </Section>
  );
}