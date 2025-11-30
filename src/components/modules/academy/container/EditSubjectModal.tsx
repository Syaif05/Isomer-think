import { useState } from 'react';
import { User, Clock, MapPin, Calendar, Palette } from 'lucide-react';

interface Props {
  subject: any;
  onClose: () => void;
  onSave: (id: string, data: any) => void;
}

const COLORS = [
  { name: 'Blue', value: 'blue', bg: 'bg-blue-500' },
  { name: 'Green', value: 'green', bg: 'bg-emerald-500' },
  { name: 'Purple', value: 'purple', bg: 'bg-violet-500' },
  { name: 'Orange', value: 'orange', bg: 'bg-orange-500' },
  { name: 'Red', value: 'red', bg: 'bg-rose-500' },
  { name: 'Slate', value: 'slate', bg: 'bg-slate-500' },
  // NEW
  { name: 'Cyan', value: 'cyan', bg: 'bg-cyan-500' },
  { name: 'Teal', value: 'teal', bg: 'bg-teal-500' },
  { name: 'Lime', value: 'lime', bg: 'bg-lime-500' },
  { name: 'Amber', value: 'amber', bg: 'bg-amber-500' },
  { name: 'Indigo', value: 'indigo', bg: 'bg-indigo-500' },
  { name: 'Pink', value: 'pink', bg: 'bg-pink-500' },
];

export default function EditSubjectModal({ subject, onClose, onSave }: Props) {
  const [title, setTitle] = useState(subject.title);
  const [lecturer, setLecturer] = useState(subject.lecturer || '');
  const [schedule, setSchedule] = useState(subject.schedule || '');
  const [room, setRoom] = useState(subject.room || '');
  const [startDate, setStartDate] = useState(subject.startDate ? new Date(subject.startDate).toISOString().split('T')[0] : '');
  const [color, setColor] = useState(subject.color || 'blue');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(subject.id, { title, lecturer, schedule, room, color, startDate: startDate ? new Date(startDate) : null });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 animate-in zoom-in-95">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Edit Mata Kuliah</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Mata Kuliah</label>
            <input required className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center gap-1"><User size={12}/> Dosen</label>
              <input className="w-full px-4 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={lecturer} onChange={e => setLecturer(e.target.value)} />
            </div>
             <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center gap-1"><MapPin size={12}/> Ruangan</label>
              <input className="w-full px-4 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={room} onChange={e => setRoom(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center gap-1"><Clock size={12}/> Jadwal</label>
              <input className="w-full px-4 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={schedule} onChange={e => setSchedule(e.target.value)} />
            </div>
             <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1 flex items-center gap-1"><Calendar size={12}/> Pertemuan 1</label>
              <input type="date" className="w-full px-4 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 flex items-center gap-1"><Palette size={12}/> Warna Kartu</label>
            <div className="flex flex-wrap gap-3">
              {COLORS.map(c => (
                <button
                  key={c.value} type="button" onClick={() => setColor(c.value)}
                  className={`w-8 h-8 rounded-full ${c.bg} transition-transform hover:scale-110 ${color === c.value ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : ''}`}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">Batal</button>
            <button type="submit" className="px-6 py-2.5 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg transition-all">Simpan Perubahan</button>
          </div>
        </form>
      </div>
    </div>
  );
}