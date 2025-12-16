import { FileText, Folder } from "lucide-react";

export default function FilesPanel({ files }) {
  const sortedFiles = [...files].sort((a, b) =>
    a.localeCompare(b)
  );

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
      <h2 className="font-semibold mb-3 text-cyan-400 tracking-wide">
        Working Directory Files
      </h2>

      {sortedFiles.length === 0 ? (
        <div className="text-gray-500 text-sm">
          No files present
        </div>
      ) : (
        <div className="flex gap-6 flex-wrap">
          {sortedFiles.map((file) => (
            <div
              key={file}
              className="flex flex-col items-center w-20"
            >
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 shadow">
                <FileText size={28} className="text-blue-400" />
              </div>
              <span className="text-xs mt-1 text-center truncate">
                {file}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
