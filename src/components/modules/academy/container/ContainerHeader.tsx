import { ArrowLeft, TrendingUp, Quote, Plus } from 'lucide-react';

interface Props {
  title: string;
  count: number;
  onBack: () => void;
  onAdd: () => void;
  totalProgress: number;
}

export default function ContainerHeader({ title, count, onBack, onAdd, totalProgress }: Props) {
  return (
    <div className="mb-8">
      <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-slate-800 transition-colors mb-6 text-sm font-bold">
        <ArrowLeft size={16} /> Kembali
      </button>

      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight">{title}</h1>
            <span className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wider shadow-sm">
              {count} Mata Kuliah
            </span>
          </div>
          
          {/* Widget Motivasi (Agar tidak bosan) */}
          <div className="mt-4 flex items-start gap-3 p-4 bg-gradient-to-r from-slate-50 to-white border border-slate-100 rounded-xl max-w-xl">
            <Quote size={20} className="text-blue-400 flex-shrink-0 fill-blue-100" />
            <p className="text-sm text-slate-600 italic leading-relaxed">
              "Pendidikan adalah senjata paling ampuh yang bisa kamu gunakan untuk mengubah dunia."
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* Widget Progress Nyata */}
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm min-w-[240px]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                <TrendingUp size={14} /> Semester Progress
              </div>
              <span className="text-2xl font-bold text-blue-600">{totalProgress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 transition-all duration-1000 ease-out" style={{ width: `${totalProgress}%` }} />
            </div>
          </div>

          <button onClick={onAdd} className="h-14 px-6 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold shadow-xl shadow-slate-900/20 transition-all active:scale-95 flex items-center gap-2">
            <Plus size={20} /> Tambah Matkul
          </button>
        </div>
      </div>
    </div>
  );
}