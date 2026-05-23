import { useState } from "react";
import Section from "./Section";
import Btn from "./Btn";

type Choice = "камінь" | "папір" | "ножиці";

export default function RockPaperScissors() {
  const [result, setResult] = useState<string | null>(null);
  const [userChoice, setUserChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);

  const getComputerChoice = (): Choice => {
    const choices: Choice[] = ["камінь","папір","ножиці"];
    return choices[Math.floor(Math.random() * choices.length)];
  };

  const getResult = (user: Choice, computer: Choice) => {
    if (user === computer) return "Нічия";
    if (
      (user === "камінь" && computer === "ножиці") ||
      (user === "папір" && computer === "камінь") ||
      (user === "ножиці" && computer === "папір")
    ) return "Ви виграли";
    return "Ви програли";
  };

  const play = (choice: Choice) => {
    const computer = getComputerChoice();
    setUserChoice(choice);
    setComputerChoice(computer);
    setResult(getResult(choice, computer));
  };

  return (
    <Section title="Камінь, ножиці, папір">
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-3 justify-center">
          {["камінь","папір","ножиці"].map(choice => 
            <Btn k={choice} onClick={() => play(choice as Choice)} v={choice.charAt(0).toUpperCase() + choice.slice(1)}/>
          )}
        </div>

        {result && (
          <div className={`text-lg font-semibold text-center mt-2 ${
            result === "Ви виграли" ? "text-green-600" :
            result === "Ви програли" ? "text-red-600" :
            "text-gray-700"
          }`}>
            Ваш вибір: <span className="text-blue-600">{userChoice}</span><br />
            Вибір комп’ютера: <span className="text-red-600">{computerChoice}</span><br />
            {result}
          </div>
        )}
      </div>
    </Section>
  );
}