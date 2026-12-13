"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState<string | null>(null);
  const [score, setScore] = useState({ X: 0, O: 0 });
  useEffect(() => {
  const script = document.createElement("script");
  script.src = "https://telegram.org/js/telegram-web-app.js";
  script.async = true;

  script.onload = () => {
    const tg = (window as any).Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
  };

  document.head.appendChild(script);
}, []);

  const combinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  function play(index: number) {
    if (board[index] || winner) return;

    const updated = [...board];
    updated[index] = turn;
    setBoard(updated);

    const win = combinations.some(
      ([a, b, c]) =>
        updated[a] &&
        updated[a] === updated[b] &&
        updated[a] === updated[c]
    );

    if (win) {
      setWinner(turn);
      setScore((old) => ({
        ...old,
        [turn]: old[turn as "X" | "O"] + 1,
      }));
    } else if (updated.every(Boolean)) {
      setWinner("DRAW");
    } else {
      setTurn(turn === "X" ? "O" : "X");
    }
  }

  function restart() {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setWinner(null);
  }

  return (
    <main className="min-h-screen bg-[#080914] text-white px-5 py-10">

      <header className="mx-auto flex max-w-5xl justify-between">
        <h1 className="text-2xl font-black">
          DUEL<span className="text-purple-500">ARENA</span>
        </h1>
        <span className="text-green-400">● ONLINE</span>
      </header>

      <section className="mx-auto mt-16 max-w-xl text-center">

        <p className="text-sm font-bold tracking-widest text-purple-400">
          DUEL ARENA ORIGINAL
        </p>

        <h2 className="mt-3 text-5xl font-black">
          TIC TAC TOE
        </h2>

        <p className="mt-3 text-gray-400">
          Докажи, что ты лучший!
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4">

          <div className="rounded-2xl border border-purple-500 bg-[#17152d] p-5">
            <div className="text-4xl font-black text-purple-400">X</div>
            <p className="mt-2">Игрок 1</p>
            <p className="mt-2 text-3xl font-black">{score.X}</p>
          </div>

          <div className="rounded-2xl border border-blue-500 bg-[#17152d] p-5">
            <div className="text-4xl font-black text-blue-400">O</div>
            <p className="mt-2">Игрок 2</p>
            <p className="mt-2 text-3xl font-black">{score.O}</p>
          </div>

        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#121426] p-6">

          <p className="mb-6 text-lg font-bold">
            {winner === "DRAW"
              ? "🤝 Ничья!"
              : winner
                ? `🏆 Победил игрок ${winner}!`
                : `Ход игрока ${turn}`}
          </p>

          <div className="mx-auto grid max-w-xs grid-cols-3 gap-3">

            {board.map((cell, index) => (
              <button
                key={index}
                onClick={() => play(index)}
                className="flex aspect-square items-center justify-center rounded-xl border border-white/10 bg-[#20223a] text-5xl font-black transition hover:border-purple-500 hover:bg-[#30254e]"
              >
                <span className={cell === "X" ? "text-purple-400" : "text-blue-400"}>
                  {cell}
                </span>
              </button>
            ))}

          </div>

          <button
            onClick={restart}
            className="mt-8 w-full rounded-xl bg-purple-600 py-4 font-black transition hover:bg-purple-500"
          >
            НОВАЯ ИГРА
          </button>

        </div>

        <p className="mt-8 text-sm text-gray-500">
          DUEL ARENA © 2026
        </p>

      </section>
    </main>
  );
}