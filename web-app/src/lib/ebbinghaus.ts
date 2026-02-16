// 简化的艾宾浩斯复习算法 (SM-2 启发)
export function calculateNextReview(
  quality: number, // 0: 忘记, 1: 模糊, 2: 记得
  currentRepetitions: number,
  currentInterval: number,
  currentEasiness: number
) {
  let nextInterval: number
  let nextRepetitions: number
  let nextEasiness: number

  if (quality >= 1) { // 记得或模糊
    if (currentRepetitions === 0) {
      nextInterval = 1
    } else if (currentRepetitions === 1) {
      nextInterval = 2
    } else if (currentRepetitions === 2) {
      nextInterval = 4
    } else if (currentRepetitions === 3) {
      nextInterval = 7
    } else if (currentRepetitions === 4) {
      nextInterval = 15
    } else {
      nextInterval = Math.round(currentInterval * currentEasiness)
    }
    nextRepetitions = currentRepetitions + 1
    nextEasiness = currentEasiness + (0.1 - (2 - quality) * (0.08 + (2 - quality) * 0.02))
  } else { // 忘记
    nextRepetitions = 0
    nextInterval = 1
    nextEasiness = Math.max(1.3, currentEasiness - 0.2)
  }

  if (nextEasiness < 1.3) nextEasiness = 1.3

  const nextReviewAt = new Date()
  nextReviewAt.setDate(nextReviewAt.getDate() + nextInterval)
  // 设置为凌晨，方便当天复习
  nextReviewAt.setHours(0, 0, 0, 0)

  return {
    nextReviewAt,
    interval: nextInterval,
    repetitions: nextRepetitions,
    easiness: nextEasiness,
  }
}
