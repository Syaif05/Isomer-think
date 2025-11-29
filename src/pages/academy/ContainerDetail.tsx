// src/pages/academy/ContainerDetail.tsx
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, Book } from 'lucide-react'

// ⬇️ Perbaikan di sini:
//  - useAcademyStore di-import biasa
//  - Subject di-import sebagai TYPE saja
import { useAcademyStore } from '../../store/useAcademyStore'
import type { Subject } from '../../store/useAcademyStore'

import SubjectDetailModal from './SubjectDetailModal'

export default function ContainerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { containers, addSubject, fetchContainers } = useAcademyStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [subjectTitle, setSubjectTitle] = useState('')

  // Subject yang sedang dipilih (untuk modal)
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)

  const activeContainer = containers.find((c) => c.id === id)

  useEffect(() => {
    if (containers.length === 0) fetchContainers()
  }, [containers.length, fetchContainers])

  const handleCreateSubject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!subjectTitle.trim() || !id) return

    await addSubject(id, subjectTitle)
    setSubjectTitle('')
    setIsDialogOpen(false)
  }

  if (!activeContainer) {
    return <div className="p-8">Memuat data...</div>
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate('/academy')}
          className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-500 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-zinc-900">
            {activeContainer.title}
          </h1>
          <p className="text-zinc-500 text-sm">
            {activeContainer.subjects.length} Mata Kuliah
          </p>
        </div>

        <div className="ml-auto">
          <button
            onClick={() => setIsDialogOpen(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} />
            Tambah Matkul
          </button>
        </div>
      </div>

      {/* Grid Mata Kuliah */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeContainer.subjects.map((subject) => (
          <div
            key={subject.id}
            onClick={() => setSelectedSubject(subject)}
            className="bg-white border border-zinc-200 p-4 rounded-xl hover:border-blue-400 cursor-pointer transition-all group relative hover:shadow-sm"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                <Book size={16} />
              </div>
            </div>
            <h3 className="font-semibold text-zinc-900">{subject.title}</h3>
            <p className="text-xs text-zinc-500 mt-1">
              Klik untuk lihat materi
            </p>
          </div>
        ))}
      </div>

      {/* Dialog Tambah Matkul */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="font-semibold text-zinc-900 mb-4">
              Mata Kuliah Baru
            </h3>
            <form onSubmit={handleCreateSubject}>
              <input
                autoFocus
                type="text"
                className="w-full border border-zinc-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4"
                placeholder="Nama Mata Kuliah (ex: Algoritma)"
                value={subjectTitle}
                onChange={(e) => setSubjectTitle(e.target.value)}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsDialogOpen(false)}
                  className="px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 rounded-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-3 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal detail subject */}
      {selectedSubject && (
        <SubjectDetailModal
          subject={selectedSubject}
          onClose={() => setSelectedSubject(null)}
        />
      )}
    </div>
  )
}
