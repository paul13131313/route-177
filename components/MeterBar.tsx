"use client";

import { useEffect, useRef, useState } from "react";

type Particle = { id: number; left: number };

export default function MeterBar({ value }: { value: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const prevValue = useRef(value);
  const nextId = useRef(0);

  useEffect(() => {
    if (value > prevValue.current) {
      const id = nextId.current++;
      setParticles((p) => [...p, { id, left: 20 + Math.random() * 60 }]);
      const timer = setTimeout(() => {
        setParticles((p) => p.filter((particle) => particle.id !== id));
      }, 700);
      prevValue.current = value;
      return () => clearTimeout(timer);
    }
    prevValue.current = value;
  }, [value]);

  return (
    <div className="relative px-4 pt-3">
      <div className="mb-1 flex items-center justify-between text-xs font-bold text-pink-deep">
        <span>♡ ドキドキ度</span>
        <span>{value}%</span>
      </div>
      <div className="relative h-4 w-full overflow-hidden rounded-full bg-pink-soft">
        <div
          className="h-full rounded-full bg-gradient-to-r from-pink to-pink-deep transition-all duration-500 ease-out"
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
      {particles.map((p) => (
        <span
          key={p.id}
          className="heart-particle pointer-events-none absolute top-0 text-sm"
          style={{ left: `${p.left}%` }}
        >
          ♡
        </span>
      ))}
    </div>
  );
}
