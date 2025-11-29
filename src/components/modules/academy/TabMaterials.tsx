// src/components/modules/academy/TabMaterials.tsx
import { useEffect, useState } from 'react';
import { Upload, FileText, ExternalLink } from 'lucide-react';

interface Props { subjectId: string; }

export default function TabMaterials({ subjectId }: Props) {
  const [files, setFiles] = useState<any[]>([]);

  useEffect(() => { load(); }, [subjectId]);
  
  const load = async () => window.api && setFiles(await window.api.getFiles(subjectId));
  
  const handleUpload = async () => {
    if (!window.api) return;
    const file = await window.api.selectFile();
    if (file) {
      await window.api.addFile(subjectId, file.path, file.name);
      load();
    }
  };

  return (
    <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
      {files.map((file) => (
        <div key={file.id} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-all group">
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-700 truncate">{file.name}</span>
              {file.syllabusItem && (
                <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded border border-blue-100 font-bold">
                  P{file.syllabusItem.week}
                </span>
              )}
            </div>
          </div>
          <button onClick={() => window.api?.openFile(file.path)} className="opacity-0 group-hover:opacity-100 p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-all">
            <ExternalLink size={18} />
          </button>
        </div>
      ))}
      <button onClick={handleUpload} className="w-full mt-2 flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 py-4 rounded-xl text-sm font-bold text-slate-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/50 transition-all">
        <Upload size={18} /> Upload Materi Baru
      </button>
    </div>
  );
}