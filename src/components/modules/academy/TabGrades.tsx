// src/components/modules/academy/TabGrades.tsx
import { useEffect, useState } from 'react';
import { Calculator } from 'lucide-react';

interface GradeComp { id: string; name: string; weight: number; score: number; }
interface Props { subjectId: string; }

export default function TabGrades({ subjectId }: Props) {
  const [grades, setGrades] = useState<GradeComp[]>([]);
  
  useEffect(() => { load(); }, [subjectId]);
  
  const load = async () => {
    if (window.api) {
      const details = await window.api.getSubjectDetails(subjectId);
      if (details) setGrades(details.grades);
    }
  };

  const handleUpdate = async (id: string, field: 'score' | 'weight', value: string) => {
    const val = parseFloat(value) || 0;
    const grade = grades.find(g => g.id === id);
    if (!grade) return;

    // Optimistic Update
    const newGrades = grades.map(g => g.id === id ? { ...g, [field]: val } : g);
    setGrades(newGrades);

    // Backend Update
    const target = newGrades.find(g => g.id === id)!;
    if (window.api) await window.api.updateGrade(id, target.score, target.weight);
  };

  const finalScore = grades.reduce((acc, curr) => acc + (curr.score * (curr.weight / 100)), 0);
  
  const getGradeLetter = (score: number) => {
    if (score >= 85) return 'A';
    if (score >= 70) return 'B';
    if (score >= 55) return 'C';
    if (score >= 40) return 'D';
    return 'E';
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg flex items-center justify-between">
        <div>
          <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-1">Prediksi Nilai Akhir</p>
          <h2 className="text-4xl font-bold">{finalScore.toFixed(1)}</h2>
        </div>
        <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-xl text-3xl font-bold border border-white/20">
          {getGradeLetter(finalScore)}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs border-b border-slate-100">
            <tr>
              <th className="px-6 py-4">Komponen</th>
              <th className="px-6 py-4">Bobot (%)</th>
              <th className="px-6 py-4">Nilai Kamu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {grades.map((g) => (
              <tr key={g.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-700">{g.name}</td>
                <td className="px-6 py-4">
                  <input 
                    type="number" 
                    className="w-16 bg-slate-100 border-none rounded-lg px-2 py-1 text-center font-bold text-slate-600 focus:ring-2 focus:ring-blue-500"
                    value={g.weight}
                    onChange={(e) => handleUpdate(g.id, 'weight', e.target.value)}
                  />
                </td>
                <td className="px-6 py-4">
                  <input 
                    type="number" 
                    className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-center font-bold text-blue-600 focus:ring-2 focus:ring-blue-500"
                    value={g.score}
                    onChange={(e) => handleUpdate(g.id, 'score', e.target.value)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-center text-slate-400">Total Bobot: {grades.reduce((a, b) => a + b.weight, 0)}% (Harus 100%)</p>
    </div>
  );
}