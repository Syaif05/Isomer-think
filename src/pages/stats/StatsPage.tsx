// src/pages/stats/StatsPage.tsx
import { useEffect, useState } from 'react';
import { BarChart2, TrendingUp } from 'lucide-react';
import WeeklyChart from '../../components/charts/WeeklyChart';

export default function StatsPage() {
  const [weeklyData, setWeeklyData] = useState<{ name: string; minutes: number }[]>([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    if (window.api) {
      const data = await window.api.getWeeklyStats();
      setWeeklyData(data);
    }
  };

  const totalWeekly = weeklyData.reduce((acc, curr) => acc + curr.minutes, 0);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">Statistik Belajar</h1>
        <p className="text-zinc-500 mt-1">Pantau konsistensi dan performa belajarmu.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Kartu Grafik Utama */}
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <BarChart2 size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900">Aktivitas 7 Hari Terakhir</h3>
                <p className="text-sm text-zinc-500">Durasi fokus per hari</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-zinc-500 uppercase font-semibold">Total Minggu Ini</p>
              <p className="text-2xl font-bold text-zinc-900">{totalWeekly} <span className="text-sm font-normal text-zinc-400">Menit</span></p>
            </div>
          </div>
          <WeeklyChart data={weeklyData} />
        </div>

        {/* Insight Card (Placeholder untuk Heatmap masa depan) */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 text-white p-6 rounded-xl shadow-lg">
          <div className="flex items-center gap-3 mb-4 text-blue-300">
            <TrendingUp size={20} />
            <span className="font-medium">Insight</span>
          </div>
          <h3 className="text-xl font-bold mb-2">Konsistensi adalah Kunci</h3>
          <p className="text-zinc-300 text-sm leading-relaxed mb-6">
            Grafik di atas menunjukkan pola belajarmu. Cobalah untuk mempertahankan setidaknya 25 menit fokus setiap hari untuk membangun kebiasaan yang kuat.
          </p>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-3/4" />
          </div>
          <p className="text-xs text-zinc-400 mt-2 text-right">Target Mingguan: 75%</p>
        </div>
      </div>
    </div>
  );
}