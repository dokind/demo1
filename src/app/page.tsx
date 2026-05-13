"use client";

import { useState } from "react";
import { flashcards } from "./flashcards";

export default function Home() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [order, setOrder] = useState(() => flashcards.map((_, i) => i));

  const card = flashcards[order[index]];
  const total = flashcards.length;

  const goTo = (next: number) => {
    setFlipped(false);
    setIndex((next + total) % total);
  };

  const shuffle = () => {
    const shuffled = [...order];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setOrder(shuffled);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-indigo-50 via-white to-pink-50 p-6 font-sans dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <div className="w-full max-w-xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Flashcards
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            English → Spanish · Click the card to flip
          </p>
        </header>

        <div className="mb-4 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
          <span className="font-medium">
            Card {index + 1} of {total}
          </span>
          <button
            onClick={shuffle}
            className="rounded-full px-3 py-1 text-xs font-medium text-indigo-600 transition hover:bg-indigo-100 dark:text-indigo-400 dark:hover:bg-indigo-950"
          >
            ↻ Shuffle
          </button>
        </div>

        <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-300"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>

        <button
          onClick={() => setFlipped((f) => !f)}
          className="group relative block h-72 w-full perspective-distant"
          aria-label="Flip card"
        >
          <div
            className={`relative h-full w-full rounded-2xl shadow-xl transition-transform duration-500 transform-3d ${
              flipped ? "transform-[rotateY(180deg)]" : ""
            }`}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-8 backface-hidden dark:border-zinc-800 dark:bg-zinc-900">
              <span className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-400">
                English
              </span>
              <span className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
                {card.word}
              </span>
              <span className="mt-6 text-xs text-zinc-400">
                Click to reveal translation
              </span>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-indigo-200 bg-linear-to-br from-indigo-500 to-purple-600 p-8 text-white backface-hidden transform-[rotateY(180deg)]">
              <span className="mb-3 text-xs font-medium uppercase tracking-widest text-indigo-200">
                Spanish
              </span>
              <span className="text-4xl font-bold">{card.translation}</span>
              <span className="mt-6 max-w-sm text-center text-sm italic text-indigo-100">
                &ldquo;{card.example}&rdquo;
              </span>
            </div>
          </div>
        </button>

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            onClick={() => goTo(index - 1)}
            className="flex-1 rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            ← Previous
          </button>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Flip
          </button>
          <button
            onClick={() => goTo(index + 1)}
            className="flex-1 rounded-full bg-indigo-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-indigo-500"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
