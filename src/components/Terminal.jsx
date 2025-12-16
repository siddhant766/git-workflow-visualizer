import { useState, useRef, useEffect } from "react";

export default function Terminal({ onRun, logs }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const terminalRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom on new logs
  useEffect(() => {
    terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
  }, [logs]);

  // Keep focus on input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e) => {
    // ENTER → run command
    if (e.key === "Enter" && input.trim() !== "") {
      onRun(input);
      setHistory((prev) => [...prev, input]);
      setHistoryIndex(-1);
      setInput("");
    }

    // ARROW UP → previous command
    if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      const newIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(historyIndex - 1, 0);

      setHistoryIndex(newIndex);
      setInput(history[newIndex]);
    }

    // ARROW DOWN → next command
    if (e.key === "ArrowDown") {
      if (history.length === 0) return;

      const newIndex = historyIndex + 1;

      if (newIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    }
  };

  return (
    <div
      ref={terminalRef}
      className="bg-black border border-slate-800 text-green-400 font-mono text-sm h-64 p-3 rounded-lg overflow-auto"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Output logs */}
      {logs.map((log, i) => (
        <div key={i} className="whitespace-pre-wrap">
          {log}
        </div>
      ))}

      {/* Prompt line */}
      <div className="flex items-center">
        <span className="mr-2 text-green-500">$</span>
        <input
          ref={inputRef}
          className="bg-black flex-1 outline-none text-green-400 caret-green-400"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
        />
        <span className="ml-1 animate-pulse">▮</span>
      </div>
    </div>
  );
}
