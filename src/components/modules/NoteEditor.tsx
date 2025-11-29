import { useState } from 'react';
import { Save, ArrowLeft, Trash2 } from 'lucide-react';

interface Note {
  id?: string;
  title: string;
  content: string;
}

interface Props {
  note?: Note;
  onSave: (title: string, content: string, id?: string) => void;
  onCancel: () => void;
  onDelete?: (id: string) => void;
}

export default function NoteEditor({ note, onSave, onCancel, onDelete }: Props) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');

  const handleSave = () => {
    if (!title.trim()) return alert("Judul harus diisi");
    onSave(title, content, note?.id);
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in fade-in slide-in-from-right-4 duration-200">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-zinc-100">
        <button onClick={onCancel} className="flex items-center gap-1 text-zinc-500 hover:text-zinc-800 text-sm font-medium px-2 py-1 rounded hover:bg-zinc-100">
          <ArrowLeft size={16} /> Kembali
        </button>
        <div className="flex items-center gap-2">
           {note?.id && onDelete && (
            <button onClick={() => onDelete(note.id!)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded">
              <Trash2 size={18} />
            </button>
          )}
          <button onClick={handleSave} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700">
            <Save size={16} /> Simpan
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex flex-col p-6 overflow-y-auto">
        <input
          type="text"
          placeholder="Judul Catatan..."
          className="text-2xl font-bold text-zinc-900 placeholder:text-zinc-300 border-none focus:ring-0 p-0 mb-4 bg-transparent outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus={!note}
        />
        <textarea
          placeholder="Mulai menulis rangkuman di sini..."
          className="flex-1 resize-none border-none focus:ring-0 p-0 text-zinc-700 leading-relaxed bg-transparent outline-none h-full"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
    </div>
  );
}