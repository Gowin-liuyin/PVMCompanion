import nodemailer from 'nodemailer'
import prisma from './prisma'

export async function sendReviewReminder(email: string) {
  const now = new Date()
  const dueWords = await prisma.word.findMany({
    where: {
      nextReviewAt: {
        lte: now,
      },
    },
  })

  if (dueWords.length === 0) return

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const wordList = dueWords.map(w => `- ${w.original}`).join('
')

  await transporter.sendMail({
    from: `"ScholarVocab" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `今日复习提醒：你有 ${dueWords.length} 个单词待复习`,
    text: `你好！今天你有 ${dueWords.length} 个单词需要复习，遵循艾宾浩斯遗忘曲线，请及时巩固：

${wordList}

点击这里开始复习: http://localhost:3000/review`,
  })
}
