import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useIsPresent } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import FlowHeader from '../components/layout/FlowHeader'
import ScreenBackground from '../components/layout/ScreenBackground'
import GuideArrowButton from '../components/navigation/GuideArrowButton'
import TutorialBubbleQuiz from '../components/quiz/TutorialBubbleQuiz'
import { getRandomQuizQuestions } from '../data/quizQuestions'
import type { QuizOption, QuizQuestion } from '../data/quizQuestions'
import { audioManager } from '../services/audio/AudioManager'
import './QuizPage.css'

type QuizPageProps = { onReturnHome: () => void }

const questionVariants: Variants = {
  enter: { opacity: 0, x: 54, y: 8, scale: 0.96 },
  center: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.38, ease: 'easeOut' } },
  exit: { opacity: 0, x: -54, y: -4, scale: 0.97, transition: { duration: 0.32, ease: 'easeIn' } },
}

const cardVariants: Variants = {
  initial: { opacity: 0, y: -30, scale: 0.92 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 16, mass: 0.8 } },
}

const optionListVariants: Variants = {
  initial: {},
  visible: { transition: { staggerChildren: 0.115, delayChildren: 0.08 } },
}

const optionVariants: Variants = {
  initial: { opacity: 0, y: 18, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 280, damping: 21 } },
}

function QuizAnswerOption({ option, selectedId, onSelect, interactive, animateSelection }: {
  option: QuizOption
  selectedId: string | undefined
  onSelect: () => void
  interactive: boolean
  animateSelection: boolean
}) {
  const answered = selectedId !== undefined
  const selected = selectedId === option.id
  const state = answered ? (option.isCorrect ? 'correct' : selected ? 'incorrect' : 'disabled') : 'default'
  const burstOffsets = [
    { x: -34, y: -25 }, { x: -14, y: -36 }, { x: 15, y: -34 }, { x: 36, y: -18 },
    { x: -38, y: 16 }, { x: -15, y: 32 }, { x: 16, y: 34 }, { x: 39, y: 13 },
  ]

  return (
    <motion.div
      className="quiz-option-motion"
      whileTap={!answered && interactive ? { scale: 0.96 } : undefined}
      animate={animateSelection && selected
        ? option.isCorrect
          ? { scale: [1, 1.07, 0.98, 1] }
          : { x: [0, -6, 6, -3, 3, 0], scale: [1, 1.02, 1] }
        : { x: 0, scale: 1 }}
      transition={animateSelection && selected
        ? { duration: 0.45, ease: 'easeInOut' }
        : { type: 'spring', stiffness: 400, damping: 18 }}
    >
      <Button
        className={`quiz-option quiz-option--${state}${selected ? ' quiz-option--selected' : ''}`}
        sfx={null}
        onClick={onSelect}
        disabled={answered || !interactive}
        aria-pressed={selected}
      >
        <span className="quiz-option-letter">{option.id}</span>
        <span>{option.text}</span>
        {answered && (option.isCorrect || selected) && <span className="quiz-option-mark" aria-hidden="true">{option.isCorrect ? '✓' : '✕'}</span>}
      </Button>
      {selected && option.isCorrect && animateSelection && (
        <span className="quiz-sparkles" aria-hidden="true">
          {burstOffsets.map((offset, sparkle) => (
            <motion.span
              key={sparkle}
              className="quiz-confetti-piece"
              style={{ left: '50%', top: '50%', backgroundColor: ['#f58f20', '#ffd45a', '#39874e', '#c8102e'][sparkle % 4] }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
              animate={{ opacity: [0, 1, 1, 0], x: offset.x, y: offset.y, scale: [0.3, 1, 0.8], rotate: sparkle % 2 ? 120 : -120 }}
              transition={{ duration: 0.7, delay: sparkle * 0.025, ease: 'easeOut' }}
            >✦</motion.span>
          ))}
        </span>
      )}
    </motion.div>
  )
}

function QuizResult({ correct, total, onReplay, onReturnHome }: {
  correct: number
  total: number
  onReplay: () => void
  onReturnHome: () => void
}) {
  return (
    <Card as="section" variant="result" className="quiz-result">
      <header className="quiz-result-header">
        <h2>QUIZ SELESAI!</h2>
        <p>Hebat, terima kasih sudah belajar bersama!</p>
      </header>
      <div className="quiz-result-star" aria-hidden="true">★</div>
      <div className="quiz-score">{Math.round(correct / total * 100)}<span>%</span></div>
      <dl className="quiz-result-stats">
        <div><dt>Benar</dt><dd>{correct}</dd></div>
        <div><dt>Salah</dt><dd>{total - correct}</dd></div>
        <div><dt>Total</dt><dd>{total}</dd></div>
      </dl>
      <Button className="quiz-action" onClick={onReplay}>MAIN LAGI</Button>
      <Button className="quiz-action quiz-action--secondary" onClick={onReturnHome}>KEMBALI KE BERANDA</Button>
    </Card>
  )
}

function QuizQuestionView({ question, selectedId, onSelect, interactive, animateSelection, speaker }: {
  question: QuizQuestion
  selectedId: string | undefined
  onSelect: (option: QuizOption) => void
  interactive: boolean
  animateSelection: boolean
  speaker: 'angga' | 'ingga'
}) {
  const isPresent = useIsPresent()
  const selected = question.options.find((option) => option.id === selectedId)
  return (
    <div className="quiz-question-view">
      <motion.div className="quiz-question-card" variants={cardVariants} initial="initial" animate="visible"><h2>{question.question}</h2></motion.div>
      <motion.div className="quiz-options" aria-label="Pilihan jawaban" variants={optionListVariants} initial="initial" animate="visible">
        {question.options.map((option) => (
          <motion.div variants={optionVariants} key={option.id}>
            <QuizAnswerOption option={option} selectedId={selectedId} interactive={interactive && isPresent} animateSelection={animateSelection} onSelect={() => onSelect(option)} />
          </motion.div>
        ))}
      </motion.div>
      {selected && (
        <div className="quiz-tutorial-slot" role="status">
          <TutorialBubbleQuiz
            key={`${question.id}-${selected.id}`}
            correct={selected.isCorrect}
            explanation={question.explanation}
            speaker={speaker}
          />
        </div>
      )}
    </div>
  )
}

export default function QuizPage({ onReturnHome }: QuizPageProps) {
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>(() => getRandomQuizQuestions(10))
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [finished, setFinished] = useState(false)
  const answeredQuestions = useRef(new Set<string>())
  const question = sessionQuestions[index]
  const selectedId = answers[index]
  const correct = answers.reduce((count, answer, answerIndex) =>
    count + (sessionQuestions[answerIndex].options.some((option) => option.id === answer && option.isCorrect) ? 1 : 0), 0)

  useEffect(() => () => {
    audioManager.stopQuizAnswer()
  }, [])

  useEffect(() => {
    if (finished) audioManager.playSfx('resultsReveal')
  }, [finished])

  const changeQuestion = (nextIndex: number) => {
    audioManager.stopQuizAnswer()
    setIndex(nextIndex)
  }

  const replay = () => {
    audioManager.stopQuizAnswer()
    answeredQuestions.current.clear()
    setSessionQuestions(getRandomQuizQuestions(10))
    setIndex(0)
    setAnswers([])
    setFinished(false)
  }

  return (
    <main className="figma-host">
      <MotionConfig reducedMotion="never">
      <ScreenBackground as="section" className="figma-frame quiz-frame" aria-label="Quiz edukasi">
        <FlowHeader title="QUIZ" subtitle="Yuk, belajar sambil bermain!" />
        <div className="quiz-content">
          {finished ? (
            <QuizResult correct={correct} total={sessionQuestions.length} onReplay={replay} onReturnHome={onReturnHome} />
          ) : (
            <>
              <div className="quiz-toolbar">
                <motion.div className="quiz-home-motion" whileTap={{ scale: 0.9 }} transition={{ type: 'spring', stiffness: 420, damping: 13 }}>
                  <Button className="quiz-home" onClick={onReturnHome} aria-label="Kembali ke beranda">
                    <img src="/assets/home.svg" alt="" />
                  </Button>
                </motion.div>
                Pertanyaan {index + 1}/{sessionQuestions.length}
              </div>
              <div className="quiz-progress" role="progressbar" aria-label="Progress Quiz" aria-valuemin={0} aria-valuemax={sessionQuestions.length} aria-valuenow={index + 1}>
                <div style={{ width: `${(index + 1) / sessionQuestions.length * 100}%` }} />
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={question.id}
                  className="quiz-question-transition"
                  variants={questionVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <QuizQuestionView question={question} selectedId={selectedId} interactive animateSelection speaker={index % 2 === 0 ? 'angga' : 'ingga'} onSelect={(option) => {
                    if (selectedId !== undefined || answeredQuestions.current.has(question.id)) return
                    answeredQuestions.current.add(question.id)
                    setAnswers((current) => current[index] === undefined ? [...current, option.id] : current)
                    audioManager.playQuizAnswer(option.isCorrect)
                  }} />
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
        {!finished && <nav className="quiz-navigation" aria-label="Navigasi pertanyaan">
          <GuideArrowButton direction="back" className="quiz-arrow quiz-previous" aria-label="Pertanyaan sebelumnya" disabled={index === 0} onClick={() => {
            changeQuestion(index - 1)
          }} />
          <motion.div
            className="quiz-next-motion"
            initial="disabled"
            animate={selectedId === undefined ? 'disabled' : 'ready'}
            variants={{
              disabled: { opacity: 0.72, scale: 0.86 },
              ready: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 14 } },
            }}
          >
          <GuideArrowButton direction="next" className="quiz-arrow quiz-next" aria-label={index === sessionQuestions.length - 1 ? 'Lihat hasil Quiz' : 'Pertanyaan berikutnya'} disabled={selectedId === undefined} onClick={() => {
              if (selectedId === undefined) return
              if (index === sessionQuestions.length - 1) {
                audioManager.stopQuizAnswer()
                setFinished(true)
              } else changeQuestion(index + 1)
            }} />
          </motion.div>
        </nav>}
      </ScreenBackground>
      </MotionConfig>
    </main>
  )
}
