import prisma from '@/lib/prisma'
import { Trash2 } from 'lucide-react'

export default async function WordsPage() {
  const words = await prisma.word.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">我的词库</h1>
        <span className="text-slate-500">{words.length} 个单词</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">单词</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">释义</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">复习进度</th>
              <th className="px-6 py-4 text-sm font-semibold text-slate-600">下次复习</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {words.map((word) => (
              <tr key={word.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 font-medium text-slate-900">{word.original}</td>
                <td className="px-6 py-4 text-slate-600">{word.translation}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    word.status === 'MASTERED' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {word.status} ({word.repetitions}次)
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  {new Date(word.nextReviewAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
