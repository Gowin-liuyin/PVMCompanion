import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { calculateNextReview } from '@/lib/ebbinghaus'

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { quality } = await req.json() // 0, 1, 2
    const { id } = params

    const word = await prisma.word.findUnique({ where: { id } })
    if (!word) {
      return NextResponse.json({ error: 'Word not found' }, { status: 404 })
    }

    const updates = calculateNextReview(
      quality,
      word.repetitions,
      word.interval,
      word.easiness
    )

    const updatedWord = await prisma.word.update({
      where: { id },
      data: {
        ...updates,
        status: updates.repetitions > 5 ? 'MASTERED' : 'LEARNING',
      },
    })

    return NextResponse.json(updatedWord)
  } catch (error) {
    console.error('Error updating review:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
