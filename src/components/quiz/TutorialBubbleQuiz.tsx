import TutorialBubble from '../tutorial/TutorialBubble'
import type { TutorialSpeaker } from '../tutorial/TutorialBubble'

type TutorialBubbleQuizProps = {
  correct: boolean
  explanation?: string
  speaker: TutorialSpeaker
}

export default function TutorialBubbleQuiz({ correct, explanation, speaker }: TutorialBubbleQuizProps) {
  const message = correct
    ? `Hebat! Jawabanmu benar. ${explanation ?? 'Kamu sudah memahami materi dengan baik.'}`
    : `Belum tepat, yuk belajar lagi! ${explanation ?? 'Coba pahami kembali materi ini.'}`

  return (
    <TutorialBubble speaker={speaker} autoCollapse={false} className="tutorial-bubble--quiz">
      {message}
    </TutorialBubble>
  )
}
