import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const { original, translation, context } = await req.json()

    if (!original || !translation) {
      return NextResponse.json({ error: 'Missing original or translation' }, { status: 400 })
    }

    const word = await prisma.word.create({
      data: {
        original,
        translation,
        context,
        nextReviewAt: new Date(), // 初始复习时间为现在
      },
    })

    return NextResponse.json(word)
  } catch (error) {
    console.error('Error creating word:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const words = await prisma.word.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(words)
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
