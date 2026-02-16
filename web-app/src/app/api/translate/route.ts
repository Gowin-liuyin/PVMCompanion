import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// 模拟翻译功能，之后可以集成 OpenAI 或 DeepL
async function translateText(text: string) {
  // 这里可以替换为真实的 API 调用
  // const response = await openai.chat.completions.create(...)
  return `[翻译] ${text}` 
}

export async function POST(req: Request) {
  try {
    const { text, context } = await req.json()

    if (!text) {
      return NextResponse.json({ error: 'No text provided' }, { status: 400 })
    }

    const translation = await translateText(text)

    const word = await prisma.word.create({
      data: {
        original: text,
        translation: translation,
        context: context,
        nextReviewAt: new Date(),
      },
    })

    return NextResponse.json({ success: true, word })
  } catch (error) {
    console.error('Translation error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
