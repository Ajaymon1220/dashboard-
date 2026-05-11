import { useRef } from 'react'
import { motion, useScroll, useInView } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

// WordsPullUp Component
interface WordsPullUpProps {
  text: string
  showAsterisk?: boolean
  className?: string
}

const WordsPullUp: React.FC<WordsPullUpProps> = ({ text, showAsterisk = false, className = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  const words = text.split(' ')
  
  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, wordIndex) => (
        <motion.span
          key={wordIndex}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            duration: 0.8,
            delay: wordIndex * 0.08,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="mr-[0.25em]"
        >
          {word}
          {showAsterisk && wordIndex === words.length - 1 && word.includes('a') && (
            <span 
              className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]"
              style={{ color: '#E1E0CC' }}
            >
              *
            </span>
          )}
        </motion.span>
      ))}
    </span>
  )
}

// WordsPullUpMultiStyle Component
interface WordSegment {
  text: string
  className: string
}

interface WordsPullUpMultiStyleProps {
  segments: WordSegment[]
  className?: string
}

const WordsPullUpMultiStyle: React.FC<WordsPullUpMultiStyleProps> = ({ segments, className = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  const allWords: { word: string; className: string }[] = []
  
  segments.forEach(segment => {
    const words = segment.text.split(' ')
    words.forEach(word => {
      allWords.push({ word, className: segment.className })
    })
  })
  
  return (
    <span ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {allWords.map(({ word, className: wordClass }, index) => (
        <motion.span
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            duration: 0.8,
            delay: index * 0.08,
            ease: [0.16, 1, 0.3, 1]
          }}
          className={`${wordClass} mr-[0.25em]`}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

// AnimatedLetter Component for About section with proper scroll-linked animation
interface AnimatedLetterWithScrollProps {
  char: string
  index?: number
  totalChars?: number
  scrollProgress: any
}

const AnimatedLetterWithScroll: React.FC<AnimatedLetterWithScrollProps> = ({ char, scrollProgress }) => {
  return (
    <motion.span 
      style={{
        opacity: scrollProgress
      }}
    >
      {char}
    </motion.span>
  )
}

// Hero Section
const HeroSection: React.FC = () => {
  return (
    <section className="h-screen p-4 md:p-6 relative">
      <div className="relative h-full w-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" type="video/mp4" />
        </video>
        
        {/* Noise Overlay */}
        <div className="noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
        
        {/* Navbar */}
        <nav className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 z-20">
          <ul className="flex gap-3 sm:gap-6 md:gap-12 lg:gap-14">
            {['Our story', 'Collective', 'Workshops', 'Programs', 'Inquiries'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-[10px] sm:text-xs md:text-sm block transition-colors"
                  style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#E1E0CC'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)'}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-10">
          <div className="grid grid-cols-12 gap-4">
            {/* Left Column - Heading */}
            <div className="col-span-12 lg:col-span-8">
              <motion.h1
                className="font-medium leading-[0.85] tracking-[-0.07em] relative inline-block"
                style={{
                  fontSize: 'clamp(100px, 26vw, 300px)',
                  color: '#E1E0CC'
                }}
              >
                <WordsPullUp text="Prisma" showAsterisk />
              </motion.h1>
            </div>
            
            {/* Right Column - Description + CTA */}
            <div className="col-span-12 lg:col-span-4 flex flex-col items-start lg:items-end">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.5,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="text-primary/70 text-xs sm:text-sm md:text-base mb-4 md:mb-6 max-w-md"
                style={{ lineHeight: 1.2, color: 'rgba(225, 224, 204, 0.7)' }}
              >
                Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.
              </motion.p>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.7,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                <button className="group bg-primary rounded-full px-5 py-3 sm:px-6 sm:py-3.5 flex items-center gap-2 hover:gap-3 transition-all">
                  <span className="text-black font-medium text-sm sm:text-base">Join the lab</span>
                  <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// About Section
const AboutSection: React.FC = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  })
  
  const bodyText = "Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
  const chars = bodyText.split('')
  
  return (
    <section ref={containerRef} className="bg-black py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <div className="bg-[#101010] rounded-2xl p-8 md:p-12 lg:p-16">
          {/* Label */}
          <p className="text-primary text-[10px] sm:text-xs mb-6 md:mb-8 uppercase tracking-wider">
            Visual arts
          </p>
          
          {/* Main Heading */}
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto leading-[0.95] sm:leading-[0.9] mb-8 md:mb-12">
            <WordsPullUpMultiStyle
              segments={[
                { text: 'I am Marcus Chen,', className: 'font-normal' },
                { text: 'a self-taught director.', className: 'italic font-serif' },
                { text: 'I have skills in color grading, visual effects, and narrative design.', className: 'font-normal' }
              ]}
            />
          </div>
          
          {/* Body Paragraph with Scroll-linked Animation */}
          <div className="max-w-2xl mx-auto">
            <p className="text-[#DEDBC8] text-xs sm:text-sm md:text-base leading-relaxed">
              {chars.map((char, index) => (
                <AnimatedLetterWithScroll
                  key={index}
                  char={char}
                  index={index}
                  totalChars={chars.length}
                  scrollProgress={scrollYProgress}
                />
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// Features Section
const FeaturesSection: React.FC = () => {
  return (
    <section className="min-h-screen bg-black relative">
      {/* Subtle noise background */}
      <div className="bg-noise opacity-[0.15] pointer-events-none" />
      
      <div className="relative z-10 py-16 md:py-24 px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <WordsPullUpMultiStyle
            segments={[
              { text: 'Studio-grade workflows for visionary creators.', className: 'text-primary' },
              { text: 'Built for pure vision. Powered by art.', className: 'text-gray-500' }
            ]}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal"
          />
        </div>
        
        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1">
          <FeatureCard1 />
          <FeatureCard2 />
          <FeatureCard3 />
          <FeatureCard4 />
        </div>
      </div>
    </section>
  )
}

// Feature Card 1 - Video Card
const FeatureCard1: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] relative overflow-hidden rounded-lg bg-[#212121]"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4" type="video/mp4" />
      </video>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="text-[#E1E0CC] text-sm md:text-base font-medium">Your creative canvas.</p>
      </div>
    </motion.div>
  )
}

// Feature Card 2 - Project Storyboard
const FeatureCard2: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.15,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] bg-[#212121] rounded-lg p-4 md:p-6 flex flex-col"
    >
      <img
        src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
        alt=""
        className="w-10 h-10 sm:w-12 sm:h-12 rounded mb-4"
      />
      <h3 className="text-[#E1E0CC] text-lg md:text-xl font-medium mb-4">
        <span className="text-primary/70 mr-2">01</span>
        Project Storyboard.
      </h3>
      <ul className="space-y-3 flex-1">
        {[
          'Visual planning tools',
          'Scene breakdown & organization',
          'Collaborative annotations',
          'Export to production pipeline'
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span className="text-gray-400 text-sm">{item}</span>
          </li>
        ))}
      </ul>
      <a href="#" className="text-primary text-sm mt-4 inline-flex items-center gap-1 group">
        Learn more
        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:-rotate-0 transition-transform" />
      </a>
    </motion.div>
  )
}

// Feature Card 3 - Smart Critiques
const FeatureCard3: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] bg-[#212121] rounded-lg p-4 md:p-6 flex flex-col"
    >
      <img
        src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
        alt=""
        className="w-10 h-10 sm:w-12 sm:h-12 rounded mb-4"
      />
      <h3 className="text-[#E1E0CC] text-lg md:text-xl font-medium mb-4">
        <span className="text-primary/70 mr-2">02</span>
        Smart Critiques.
      </h3>
      <ul className="space-y-3 flex-1">
        {[
          'AI-powered analysis',
          'Creative notes & suggestions',
          'Tool integrations'
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span className="text-gray-400 text-sm">{item}</span>
          </li>
        ))}
      </ul>
      <a href="#" className="text-primary text-sm mt-4 inline-flex items-center gap-1 group">
        Learn more
        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:-rotate-0 transition-transform" />
      </a>
    </motion.div>
  )
}

// Feature Card 4 - Immersion Capsule
const FeatureCard4: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.45,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] bg-[#212121] rounded-lg p-4 md:p-6 flex flex-col"
    >
      <img
        src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
        alt=""
        className="w-10 h-10 sm:w-12 sm:h-12 rounded mb-4"
      />
      <h3 className="text-[#E1E0CC] text-lg md:text-xl font-medium mb-4">
        <span className="text-primary/70 mr-2">03</span>
        Immersion Capsule.
      </h3>
      <ul className="space-y-3 flex-1">
        {[
          'Notification silencing',
          'Ambient soundscapes',
          'Schedule syncing'
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span className="text-gray-400 text-sm">{item}</span>
          </li>
        ))}
      </ul>
      <a href="#" className="text-primary text-sm mt-4 inline-flex items-center gap-1 group">
        Learn more
        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:-rotate-0 transition-transform" />
      </a>
    </motion.div>
  )
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-black">
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
    </div>
  )
}

export default App
