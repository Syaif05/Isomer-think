// src/components/modules/academy/syllabus/SyllabusTabMaterial.tsx
import { useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import { useUIStore } from '../../../../store/useUIStore';

interface Props {
  subjectId: string;
  syllabusId: string;
  week: number;
}

export default function SyllabusTabMaterial({ subjectId, syllabusId, week }: Props) {
  const { showDialog } = useUIStore();
  const [matTitle, setMatTitle] = useState('');

  const handleAddMaterial = async () => {
    if (!window.api) return;
    const file = await window.api.selectFile();
    if (file) {
      const finalTitle = matTitle.trim() || file.name;
      await window.api.addFile(subjectId, file.path, finalTitle, syllabusId);
      showDialog({ 
        title: 'Materi Diupload', 
        message: `File "${finalTitle}" berhasil ditambahkan ke Pertemuan ${week}.`, 
        type: 'success' 
      });
      setMatTitle('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
        <FileText size={32} className="mx-auto text-blue-400 mb-2" />
        <p className="text-sm font-medium text-blue-900 mb-1">Upload Materi Pertemuan {week}</p>
        <p className="text-xs text-blue-600 mb-4">PDF, PPTX, DOCX</p>
        
        <input 
          type="text" 
          className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm mb-3 focus:outline-none bg-white" 
          placeholder="Judul Materi (Opsional)"
          value={matTitle}
          onChange={e => setMatTitle(e.target.value)}
        />
        
        <button 
          onClick={handleAddMaterial} 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-blue-700 transition-all flex items-center gap-2 mx-auto"
        >
          <Upload size={16} /> Pilih File & Simpan
        </button>
      </div>
    </div>
  );
}