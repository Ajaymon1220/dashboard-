import React, { useRef } from 'react'
import { useScroll } from 'framer-motion'
import { WordsPullUpMultiStyle, AnimatedLetter } from '../App'

interface AboutProps {
  scrollProgress?: any
}

const About: React.FC<AboutProps> = () => {
  const textRef = useRef<HTMLParagraphElement>(null)
  
  const bodyText = "Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
  const totalChars = bodyText.length
  
  // Use scroll to drive the character reveal
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.8', 'end 0.2']
  })

  return (
    <section className="bg-black py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Inner card */}
        <div className="bg-[#101010] rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-16">
          {/* Top label */}
          <p className="text-primary text-[10px] sm:text-xs mb-6 md:mb-8 tracking-wide uppercase">
            Visual arts
          </p>

          {/* Main heading with multi-style words */}
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] mb-8 md:mb-12">
            <WordsPullUpMultiStyle
              segments={[
                { text: 'I am Marcus Chen,', className: 'font-normal' },
                { text: 'a self-taught director.', className: 'italic font-serif' },
                { text: 'I have skills in color grading, visual effects, and narrative design.', className: 'font-normal' }
              ]}
            />
          </div>

          {/* Body paragraph with scroll-linked character opacity animation */}
          <p 
            ref={textRef}
            className="text-[#DEDBC8] text-xs sm:text-sm md:text-base max-w-2xl mx-auto"
            style={{ lineHeight: '1.6' }}
          >
            {bodyText.split('').map((char, index) => (
              <AnimatedLetter
                key={index}
                char={char}
                index={index}
                totalChars={totalChars}
                scrollProgress={scrollYProgress}
              />
            ))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
