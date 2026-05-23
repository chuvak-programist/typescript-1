import { useState } from 'react';
import Btn from './Btn';
import Section from './Section';

interface Scientist {
  name: string;
  born: number;
  died: number;
}

const scientists: Scientist[] = [
  { name: 'Ісаак Ньютон', born: 1643, died: 1727 },
  { name: 'Чарльз Дарвін', born: 1809, died: 1882 },
  { name: 'Альберт Ейнштейн', born: 1879, died: 1955 },
  { name: 'Нікола Тесла', born: 1856, died: 1943 },
  { name: 'Марія Кюрі', born: 1867, died: 1934 },
  { name: 'Галілео Галілей', born: 1564, died: 1642 },
  { name: 'Макс Планк', born: 1858, died: 1947 },
  { name: 'Нільс Бор', born: 1885, died: 1962 },
  { name: 'Дмитро Менделєєв', born: 1834, died: 1907 },
  { name: 'Ервін Шредінгер', born: 1887, died: 1961 },
  { name: 'Майкл Фарадей', born: 1791, died: 1867 },
  { name: 'Луї Пастер', born: 1822, died: 1895 },
];

export default function ScientistPicker(): JSX.Element {
  const [list, setList] = useState<Scientist[]>(scientists);

  return (
    <Section title="Обери вченого">
      <div className="mb-5 flex flex-wrap">
        <Btn v="Всі" onClick={() => setList(scientists)} />
        <Btn v="19 століття" onClick={() => setList(scientists.filter(s => s.born >= 1801 && s.born <= 1900))} />
        <Btn v="Ейнштейн" onClick={() => setList(scientists.filter(s => s.name === 'Альберт Ейнштейн'))} />
        <Btn v="До 1800" onClick={() => setList(scientists.filter(s => s.born < 1800))} />
        <Btn v="Після 1880" onClick={() => setList(scientists.filter(s => s.born > 1880))} />
        <Btn v="Ньютон" onClick={() => setList(scientists.filter(s => s.name === 'Ісаак Ньютон'))} />
        <Btn v="Тесла" onClick={() => setList(scientists.filter(s => s.name === 'Нікола Тесла'))} />
        <Btn v="Довгожителі (70+)" onClick={() => setList(scientists.filter(s => (s.died - s.born) >= 70))} />
        <Btn v="Менделєєв" onClick={() => setList(scientists.filter(s => s.name === 'Дмитро Менделєєв'))} />
      </div>

      <div className="grid gap-3">
        {list.map((s) => (
          <div key={s.name} className="p-4 border rounded-xl">
            <h3 className="font-bold">{s.name}</h3>
            <p className="text-sm">{s.born} — {s.died}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}