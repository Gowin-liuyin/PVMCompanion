import Link from 'next/link'
import prisma from '@/lib/prisma'
import { GraduationCap, BookOpen, Calendar, PlusCircle } from 'lucide-react'

async function getStats() {
  const total = await prisma.word.count()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const dueToday = await prisma.word.count({
    where: {
      nextReviewAt: {
        lte: new Date(),
      },
    },
  })

  const mastered = await prisma.word.count({
    where: {
      status: 'MASTERED',
    },
  })

  return { total, dueToday, mastered }
}

export default async function Dashboard() {
  const { total, dueToday, mastered } = await getStats()

  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">ScholarVocab</h1>
        <p className="text-slate-500 text-lg">科研专业词汇动态学习助手</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
            <BookOpen size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">{total}</div>
            <div className="text-sm text-slate-500">词库总量</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-orange-50 p-3 rounded-xl text-orange-600">
            <Calendar size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-600">{dueToday}</div>
            <div className="text-sm text-slate-500">今日待复习</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-green-50 p-3 rounded-xl text-green-600">
            <GraduationCap size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{mastered}</div>
            <div className="text-sm text-slate-500">已掌握</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
        <h2 className="text-xl font-semibold mb-4 text-slate-800">
          {dueToday > 0 ? `你有 ${dueToday} 个单词需要复习` : '今天没有待复习的单词，太棒了！'}
        </h2>
        {dueToday > 0 && (
          <Link 
            href="/review" 
            className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            开始复习
          </Link>
        )}
      </div>

      <div className="mt-8 flex justify-center space-x-4">
        <Link href="/words" className="text-slate-600 hover:text-blue-600 flex items-center space-x-1">
          <PlusCircle size={18} />
          <span>查看所有词汇</span>
        </Link>
      </div>
    </div>
  )
}
