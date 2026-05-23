import { useState } from "react";
import Section from "./Section";
import Btn from "./Btn";

type TeamMember = {
  name: string;
  description: string;
};

export default function TeamSlider() {
  const team: TeamMember[] = [
    { name: "Олександр", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { name: "Марія", description: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
    { name: "Іван", description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
    { name: "Анна", description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum." },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextMember = () => {
    setCurrentIndex((prev) => (prev + 1) % team.length);
  };

  const prevMember = () => {
    setCurrentIndex((prev) => (prev - 1 + team.length) % team.length);
  };

  const currentMember = team[currentIndex];

  return (
    <Section title="Наша Команда">
      <div className="flex flex-col items-center gap-4">
        <div className="text-center mt-4 p-4 border rounded-lg shadow-md w-80">
          <h3 className="text-xl font-semibold">{currentMember.name}</h3>
          <p className="mt-2 text-gray-700">{currentMember.description}</p>
          <p className="mt-2 text-sm text-gray-500">Учасник {currentIndex + 1} з {team.length}</p>
        </div>
        <div className="flex gap-3 justify-center">
          <Btn k="prev" onClick={prevMember} v="← Попередній" />
          <Btn k="next" onClick={nextMember} v="Наступний →" />
        </div>

        
      </div>
    </Section>
  );
}