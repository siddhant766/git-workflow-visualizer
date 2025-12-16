import { useState } from "react";

export default function CommandInput({ onRun }) {
  const [cmd, setCmd] = useState("");

  return (
    <div className="flex gap-2">
      <span className="text-green-400">$</span>
      <input
        className="flex-1 bg-black border border-zinc-700 text-green-400 p-2 rounded font-mono"
        placeholder="git add ."
        value={cmd}
        onChange={(e) => setCmd(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onRun(cmd);
            setCmd("");
          }
        }}
      />
      <button
        className="bg-zinc-800 px-4 rounded hover:bg-zinc-700"
        onClick={() => {
          onRun(cmd);
          setCmd("");
        }}
      >
        Run
      </button>
    </div>
  );
}
