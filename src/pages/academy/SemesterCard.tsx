// src/pages/academy/SemesterCard.tsx
import { Folder, GraduationCap, ChevronRight } from 'lucide-react';

interface Props {
  title: string;
  subjectCount: number;
  type: string;
  onClick: () => void; // 1. Tambahkan prop onClick
}

export default function SemesterCard({ title, subjectCount, type, onClick }: Props) {
  return (
    <div 
      onClick={onClick} // 2. Pasang event onClick
      className="group relative bg-white border border-zinc-200 rounded-xl p-5 hover:shadow-md transition-all duration-300 hover:border-blue-300 cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${type === 'SEMESTER' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
          {type === 'SEMESTER' ? <GraduationCap size={20} /> : <Folder size={20} />}
        </div>
        <div className="bg-zinc-50 px-2 py-1 rounded-md border border-zinc-100">
          <span className="text-xs font-medium text-zinc-500">{type}</span>
        </div>
      </div>
      
      <h3 className="font-semibold text-zinc-900 text-lg mb-1">{title}</h3>
      <p className="text-sm text-zinc-500 mb-4">{subjectCount} Mata Kuliah</p>
      
      <div className="flex items-center text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
        Buka Detail <ChevronRight size={16} className="ml-1" />
      </div>
    </div>
  );
}