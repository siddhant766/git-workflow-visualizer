import { useState, useEffect } from "react";
import Terminal from "./components/Terminal";
import WorkflowDiagram from "./components/WorkflowDiagram";
import FilesPanel from "./components/FilesPanel";
import { initialState, processCommand } from "./utils/gitEngine";
import { Sun, Moon } from "lucide-react";

export default function App() {
  const [state, setState] = useState(initialState);
  const [theme, setTheme] = useState("dark");

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved);
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const runCommand = (cmd) => {
    setState((prev) => processCommand(cmd, prev));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-gray-200 p-6 space-y-6 transition-colors">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">
          Git Workflow Visualizer
        </h1>

        {/* THEME TOGGLE BUTTON */}
        <button
          onClick={() =>
            setTheme((prev) => (prev === "dark" ? "light" : "dark"))
          }
          className="p-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition"
          aria-label="Toggle Theme"
        >
          {theme === "dark" ? (
            <Sun className="text-yellow-400" />
          ) : (
            <Moon className="text-slate-700" />
          )}
        </button>
      </div>

      {/* TERMINAL + STATUS */}
      <div className="grid grid-cols-2 gap-6">

        {/* TERMINAL */}
        <div className="bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl p-4 shadow-lg">
          <h2 className="font-semibold mb-3 text-green-600 dark:text-green-400">
            Terminal
          </h2>
          <Terminal onRun={runCommand} logs={state.logs} />
        </div>

        {/* REPO STATUS */}
        <div className="bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl p-4 shadow-lg">
          <h2 className="font-semibold mb-3 text-blue-600 dark:text-blue-400">
            Repository Status
          </h2>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <StatusCard label="Working" value={state.working.length} color="green" />
            <StatusCard label="Staging" value={state.staging.length} color="amber" />
            <StatusCard label="Local" value={state.local.length} color="blue" />
            <StatusCard label="Remote" value={state.remote.length} color="purple" />
          </div>
        </div>

      </div>

      {/* WORKFLOW */}
      <div className="bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl p-4 h-[380px] shadow-lg">
        <h2 className="font-semibold mb-3 text-purple-600 dark:text-purple-400">
          Workflow Visualization
        </h2>
        <WorkflowDiagram gitState={state} />
      </div>

      {/* FILES */}
      <FilesPanel files={state.working} />

    </div>
  );
}

/* STATUS CARD */
function StatusCard({ label, value, color }) {
  const colors = {
    green: "text-green-500 dark:text-green-400",
    amber: "text-amber-500 dark:text-amber-400",
    blue: "text-blue-500 dark:text-blue-400",
    purple: "text-purple-500 dark:text-purple-400",
  };

  return (
    <div className="bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-lg p-3">
      <div className="text-xs text-slate-500 dark:text-gray-400">
        {label}
      </div>
      <div className={`text-xl font-bold ${colors[color]}`}>
        {value}
      </div>
    </div>
  );
}
