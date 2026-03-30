import { gradeCardAnswer, getCorrectAnswerText as getCorrectAnswerTextShared } from '../study/gradeCardAnswer.js'

export function checkAnswer(card, userAnswer) {
  return gradeCardAnswer(card, userAnswer, { learnFlash: false })
}

export function getCorrectAnswerText(card) {
  return getCorrectAnswerTextShared(card)
}
