export default function LogPanel({ logs }) {
  return (
    <div className="bg-black text-green-400 p-2 h-40 overflow-auto rounded text-sm font-mono">
      {logs.map((log, i) => (
        <div key={i}>{log}</div>
      ))}
    </div>
  );
}
