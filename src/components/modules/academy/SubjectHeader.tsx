import { useState } from 'react';
import { User, MapPin, Clock, Save, Calendar, Info } from 'lucide-react';

interface Props {
  subject: any;
  onUpdate: () => void;
}

export default function SubjectHeader({ subject, onUpdate }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [lecturer, setLecturer] = useState(subject.lecturer || '');
  const [room, setRoom] = useState(subject.room || '');
  const [schedule, setSchedule] = useState(subject.schedule || '');
  const [startDate, setStartDate] = useState(subject.startDate ? new Date(subject.startDate).toISOString().split('T')[0] : '');

  const handleSave = async () => {
    if (window.api) {
      const dateObj = startDate ? new Date(startDate) : undefined;
      await window.api.updateSubjectInfo(subject.id, lecturer, schedule, room, dateObj);
      setIsEditing(false);
      onUpdate();
    }
  };

  const getCurrentWeek = () => {
    if (!subject.startDate) return null;
    const start = new Date(subject.startDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    const week = Math.ceil(diffDays / 7);
    return week > 0 && week <= 14 ? week : null;
  };

  const currentWeek = getCurrentWeek();

  if (isEditing) {
    return (
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 animate-in fade-in">
        <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Edit Informasi Mata Kuliah</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Nama Dosen</label>
            <input className="w-full px-3 py-2 border rounded-lg text-sm bg-white" value={lecturer} onChange={e => setLecturer(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Jadwal (Hari, Jam)</label>
            <input className="w-full px-3 py-2 border rounded-lg text-sm bg-white" value={schedule} onChange={e => setSchedule(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Ruangan Default</label>
            <input className="w-full px-3 py-2 border rounded-lg text-sm bg-white" value={room} onChange={e => setRoom(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-slate-400 mb-1 block text-blue-600 font-bold">Tanggal Pertemuan Pertama</label>
            <input type="date" className="w-full px-3 py-2 border border-blue-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500" value={startDate} onChange={e => setStartDate(e.target.value)} />
            <p className="text-[10px] text-slate-400 mt-1">*Mengatur tanggal ini akan mereset jadwal silabus otomatis.</p>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-200 rounded-lg">Batal</button>
          <button onClick={handleSave} className="px-4 py-2 text-sm font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-1">
            <Save size={14} /> Simpan Perubahan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      {/* Current Week Indicator */}
      {currentWeek && (
        <div className="mb-4 inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-bold border border-blue-100">
          <Info size={14} />
          Sekarang memasuki Minggu ke-{currentWeek}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium cursor-pointer hover:bg-slate-200 transition-colors">
          <User size={14} />
          <span>{subject.lecturer || "Nama Dosen (Kosong)"}</span>
        </div>
        
        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium cursor-pointer hover:bg-slate-200 transition-colors">
          <Clock size={14} />
          <span>{subject.schedule || "Jadwal (Kosong)"}</span>
        </div>

        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium cursor-pointer hover:bg-slate-200 transition-colors">
          <MapPin size={14} />
          <span>{subject.room || "Ruangan (Kosong)"}</span>
        </div>

        <div onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg text-xs font-bold cursor-pointer hover:bg-blue-100 transition-colors">
          <Calendar size={14} />
          <span>{subject.startDate ? new Date(subject.startDate).toLocaleDateString() : "Set Tanggal Mulai"}</span>
        </div>
      </div>
    </div>
  );
}