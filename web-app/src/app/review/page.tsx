'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, RotateCcw, Check, HelpCircle, XCircle } from 'lucide-react'

export default function ReviewPage() {
  const [words, setWords] = useState<any[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showTranslation, setShowTranslation] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function fetchWords() {
      const res = await fetch('/api/words')
      const data = await res.json()
      // 过滤出需要复习的单词
      const now = new Date()
      const dueWords = data.filter((w: any) => new Date(w.nextReviewAt) <= now)
      setWords(dueWords)
      setLoading(false)
    }
    fetchWords()
  }, [])

  const handleReview = async (quality: number) => {
    const word = words[currentIndex]
    await fetch(`/api/words/${word.id}/review`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quality }),
    })

    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowTranslation(false)
    } else {
      router.push('/')
    }
  }

  if (loading) return <div className="p-8 text-center">加载中...</div>
  if (words.length === 0) return (
    <div className="p-12 text-center">
      <h2 className="text-2xl font-bold mb-4">没有需要复习的任务</h2>
      <button onClick={() => router.push('/')} className="text-blue-600">返回首页</button>
    </div>
  )

  const currentWord = words[currentIndex]

  return (
    <div className="max-w-2xl mx-auto p-6 min-h-screen flex flex-col justify-center">
      <div className="text-center mb-8">
        <span className="text-sm font-medium text-slate-400">
          进度: {currentIndex + 1} / {words.length}
        </span>
      </div>

      <div 
        className="bg-white rounded-3xl shadow-xl p-12 mb-8 min-h-[300px] flex flex-col items-center justify-center cursor-pointer border border-slate-100 transition-all hover:shadow-2xl"
        onClick={() => setShowTranslation(true)}
      >
        <h1 className="text-4xl font-bold text-slate-800 mb-6">{currentWord.original}</h1>
        {showTranslation ? (
          <p className="text-2xl text-blue-600 animate-in fade-in duration-500">{currentWord.translation}</p>
        ) : (
          <p className="text-slate-400 italic">点击显示释义</p>
        )}
      </div>

      {showTranslation && (
        <div className="grid grid-cols-3 gap-4 animate-in slide-in-from-bottom-4 duration-300">
          <button 
            onClick={() => handleReview(0)}
            className="flex flex-col items-center p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition"
          >
            <XCircle className="mb-1" />
            <span className="font-medium">忘记</span>
          </button>
          <button 
            onClick={() => handleReview(1)}
            className="flex flex-col items-center p-4 bg-orange-50 text-orange-600 rounded-2xl hover:bg-orange-100 transition"
          >
            <HelpCircle className="mb-1" />
            <span className="font-medium">模糊</span>
          </button>
          <button 
            onClick={() => handleReview(2)}
            className="flex flex-col items-center p-4 bg-green-50 text-green-600 rounded-2xl hover:bg-green-100 transition"
          >
            <Check className="mb-1" />
            <span className="font-medium">记得</span>
          </button>
        </div>
      )}
    </div>
  )
}
