// src/components/modules/academy/syllabus/SyllabusTabInfo.tsx
import React from 'react';

interface Props {
  topic: string;
  setTopic: (val: string) => void;
  date: string;
  setDate: (val: string) => void;
  room: string;
  setRoom: (val: string) => void;
}

export default function SyllabusTabInfo({ topic, setTopic, date, setDate, room, setRoom }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Topik Bahasan</label>
        <input 
          type="text" 
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
          value={topic} 
          onChange={(e) => setTopic(e.target.value)} 
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Tanggal</label>
          <input 
            type="date" 
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
            value={date} 
            onChange={(e) => setDate(e.target.value)} 
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Ruangan</label>
          <input 
            type="text" 
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
            placeholder="Default" 
            value={room} 
            onChange={(e) => setRoom(e.target.value)} 
          />
        </div>
      </div>
    </div>
  );
}