// src/components/modules/settings/TemplateImportModal.tsx
import { useState, useEffect } from 'react';
import { FileJson, User, Calendar, Database, CheckCircle, X, AlertTriangle, FolderInput, ArrowRight } from 'lucide-react';

interface TemplateData {
  metadata: { name: string; exportedBy: string; exportedAt: string; type: string; sourceContainer?: string };
  payload: { semesters?: any[]; };
}

interface Container { id: string; title: string; }

interface Props {
  data: TemplateData;
  containers: Container[];
  onClose: () => void;
  onConfirm: (options: any) => void;
  isProcessing: boolean;
}

export default function TemplateImportModal({ data, containers, onClose, onConfirm, isProcessing }: Props) {
  const { metadata, payload } = data;
  const subjectCount = payload.semesters?.reduce((acc, sem) => acc + (sem.subjects?.length || 0), 0) || 0;

  // Logic Smart Detect
  const sourceName = metadata.sourceContainer || metadata.name;
  const matchingContainer = containers.find(c => c.title.toLowerCase() === sourceName.toLowerCase());

  const [targetMode, setTargetMode] = useState<'NEW' | 'EXISTING'>('NEW');
  const [selectedContainerId, setSelectedContainerId] = useState(matchingContainer ? matchingContainer.id : '');
  const [newContainerName, setNewContainerName] = useState(metadata.type === 'SUBJECT' ? sourceName : `${metadata.name} (Import)`);

  // Auto-set logic saat pertama load
  useEffect(() => {
    if (matchingContainer) {
      setTargetMode('EXISTING');
    }
  }, [matchingContainer]);

  const handleConfirm = () => {
    const options = {
      strategy: 'DUPLICATE', 
      targetContainerId: targetMode === 'EXISTING' ? selectedContainerId : undefined,
      newContainerTitle: targetMode === 'NEW' ? newContainerName : undefined
    };
    onConfirm(options);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={!isProcessing ? onClose : undefined} />
      
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative z-[110] animate-in zoom-in-95 overflow-hidden border border-white/20">
        
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">
                <FileJson size={14} /> Import Template
              </div>
              <h2 className="text-xl font-bold">{metadata.name}</h2>
              <div className="flex gap-4 mt-2 text-xs text-blue-100 opacity-80">
                <span className="flex items-center gap-1"><User size={12} /> {metadata.exportedBy}</span>
                <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(metadata.exportedAt).toLocaleDateString()}</span>
              </div>
            </div>
            {!isProcessing && <button onClick={onClose} className="p-2 bg-white/10 hover:bg-white/20 rounded-full"><X size={20} /></button>}
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg shadow-sm text-blue-600"><Database size={20} /></div>
              <div>
                <p className="text-xs text-blue-600 font-bold uppercase">Isi Paket</p>
                <p className="font-bold text-blue-900">{subjectCount} Mata Kuliah</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-blue-500">Asal Semester</p>
              <p className="font-medium text-blue-800">{metadata.sourceContainer || "-"}</p>
            </div>
          </div>

          {/* Section Pemilihan Target */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              <FolderInput size={14} /> Lokasi Penyimpanan
            </h3>

            <div className="space-y-3">
              {/* Pilihan 1: Masukkan ke Semester yang Ada */}
              <label className={`flex items-start gap-3 p-3 border rounded-xl cursor-pointer transition-all ${targetMode === 'EXISTING' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-200 hover:bg-slate-50'}`}>
                <input type="radio" name="target" className="mt-1" checked={targetMode === 'EXISTING'} onChange={() => setTargetMode('EXISTING')} disabled={containers.length === 0} />
                <div className="w-full">
                  <span className={`font-bold text-sm ${targetMode === 'EXISTING' ? 'text-blue-700' : 'text-slate-700'}`}>Gabungkan ke Semester Ada</span>
                  <p className="text-xs text-slate-500 mb-2">Masukkan data mata kuliah ke dalam semester yang sudah Anda miliki.</p>
                  
                  {targetMode === 'EXISTING' && (
                    <div className="mt-2 animate-in slide-in-from-top-1">
                      {matchingContainer && (
                        <div className="flex items-center gap-2 text-xs text-green-600 mb-2 bg-green-50 p-2 rounded-lg border border-green-100">
                          <CheckCircle size={12} /> Ditemukan semester dengan nama yang sama!
                        </div>
                      )}
                      <select 
                        className="w-full p-2 text-sm border border-blue-200 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                        value={selectedContainerId}
                        onChange={e => setSelectedContainerId(e.target.value)}
                      >
                        <option value="" disabled>Pilih Semester...</option>
                        {containers.map(c => (
                          <option key={c.id} value={c.id}>{c.title}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </label>

              {/* Pilihan 2: Buat Semester Baru */}
              <label className={`flex items-start gap-3 p-3 border rounded-xl cursor-pointer transition-all ${targetMode === 'NEW' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-slate-200 hover:bg-slate-50'}`}>
                <input type="radio" name="target" className="mt-1" checked={targetMode === 'NEW'} onChange={() => setTargetMode('NEW')} />
                <div className="w-full">
                  <span className={`font-bold text-sm ${targetMode === 'NEW' ? 'text-blue-700' : 'text-slate-700'}`}>Buat Semester Baru</span>
                  <p className="text-xs text-slate-500 mb-2">Buat wadah baru untuk menampung data ini.</p>
                  
                  {targetMode === 'NEW' && (
                    <div className="mt-2 animate-in slide-in-from-top-1 flex items-center gap-2">
                      <ArrowRight size={14} className="text-blue-400" />
                      <input 
                        type="text" 
                        className="w-full p-2 text-sm border border-blue-200 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                        value={newContainerName}
                        onChange={e => setNewContainerName(e.target.value)}
                        placeholder="Nama Semester Baru"
                      />
                    </div>
                  )}
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          <button onClick={onClose} disabled={isProcessing} className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-200 rounded-xl transition-colors">Batal</button>
          <button 
            onClick={handleConfirm}
            disabled={isProcessing || (targetMode === 'EXISTING' && !selectedContainerId) || (targetMode === 'NEW' && !newContainerName)}
            className="px-6 py-2.5 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Memproses...' : <><CheckCircle size={18} /> Import Data</>}
          </button>
        </div>

      </div>
    </div>
  );
}