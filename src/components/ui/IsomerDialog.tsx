// src/components/ui/IsomerDialog.tsx
import { X, AlertCircle, CheckCircle, HelpCircle, AlertTriangle } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';

export default function IsomerDialog() {
  const { isOpen, options, closeDialog } = useUIStore();

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (options.onConfirm) options.onConfirm();
    closeDialog();
  };

  const getIcon = () => {
    switch (options.type) {
      case 'success': return <CheckCircle size={32} className="text-green-400" />;
      case 'danger': return <AlertTriangle size={32} className="text-red-400" />;
      case 'confirm': return <HelpCircle size={32} className="text-yellow-400" />;
      default: return <AlertCircle size={32} className="text-blue-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop Blur */}
      <div 
        className="absolute inset-0 bg-blue-950/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={closeDialog}
      />
      
      {/* Glass Card */}
      <div className="relative bg-white/90 backdrop-blur-xl border border-white/50 rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-in zoom-in-95 duration-200">
        <button onClick={closeDialog} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors">
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="mb-4 p-4 rounded-full bg-slate-50 border border-slate-100 shadow-inner">
            {getIcon()}
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 mb-2">{options.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">{options.message}</p>
          
          <div className="flex gap-3 w-full">
            {options.type === 'confirm' || options.type === 'danger' ? (
              <>
                <button 
                  onClick={closeDialog}
                  className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button 
                  onClick={handleConfirm}
                  className={`flex-1 py-2.5 px-4 rounded-xl font-medium text-white shadow-lg transition-all transform active:scale-95 ${
                    options.type === 'danger' 
                      ? 'bg-gradient-to-r from-red-500 to-red-600 hover:shadow-red-500/30' 
                      : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:shadow-blue-500/30'
                  }`}
                >
                  Ya, Lanjutkan
                </button>
              </>
            ) : (
              <button 
                onClick={closeDialog}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                Mengerti
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}