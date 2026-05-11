import React, { useRef } from 'react'
import { motion, useInView, useTransform } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'

// WordsPullUp component - splits text by spaces and animates each word sliding up
interface WordsPullUpProps {
  text: string
  className?: string
  showAsterisk?: boolean
}

export const WordsPullUp: React.FC<WordsPullUpProps> = ({ text, className = '', showAsterisk = false }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  const words = text.split(' ')
  
  return (
    <motion.span 
      ref={ref}
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="whitespace-nowrap mr-[0.25em]"
        >
          {word}{i === words.length - 1 && showAsterisk && <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>}
        </motion.span>
      ))}
    </motion.span>
  )
}

// WordsPullUpMultiStyle component - takes array of segments with different styles
interface WordSegment {
  text: string
  className?: string
}

interface WordsPullUpMultiStyleProps {
  segments: WordSegment[]
  className?: string
}

export const WordsPullUpMultiStyle: React.FC<WordsPullUpMultiStyleProps> = ({ segments, className = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  // Split all segments into individual words while preserving their className
  const allWords: { word: string; wordClass?: string }[] = []
  segments.forEach((segment) => {
    const words = segment.text.split(' ')
    words.forEach((word) => {
      allWords.push({
        word,
        wordClass: segment.className
      })
    })
  })
  
  return (
    <motion.span 
      ref={ref}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {allWords.map((item, i) => (
        <motion.span
          key={i}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            duration: 0.6,
            delay: i * 0.08,
            ease: [0.16, 1, 0.3, 1]
          }}
          className={`whitespace-nowrap mr-[0.25em] ${item.wordClass || ''}`}
        >
          {item.word}
        </motion.span>
      ))}
    </motion.span>
  )
}

// AnimatedLetter component for scroll-linked character reveal
interface AnimatedLetterProps {
  char: string
  index: number
  totalChars: number
  scrollProgress: any
}

export const AnimatedLetter: React.FC<AnimatedLetterProps> = ({ char, index, totalChars, scrollProgress }) => {
  const charProgress = index / totalChars
  const opacity = useTransform(
    scrollProgress,
    [charProgress - 0.1, charProgress + 0.05],
    [0.2, 1]
  )
  
  return (
    <motion.span style={{ opacity }}>
      {char}
    </motion.span>
  )
}

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Hero />
      <About />
      <Features />
    </div>
  )
}

export default App
