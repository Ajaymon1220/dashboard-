import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { WordsPullUpMultiStyle } from '../App'

const Features: React.FC = () => {
  return (
    <section className="min-h-screen bg-black relative overflow-hidden">
      {/* Subtle noise background overlay */}
      <div className="bg-noise opacity-[0.15]" />

      <div className="relative z-10 px-4 py-16 md:py-24">
        {/* Header text */}
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <WordsPullUpMultiStyle
            segments={[
              { text: 'Studio-grade workflows for visionary creators.', className: '' },
              { text: ' Built for pure vision. Powered by art.', className: 'text-gray-500' }
            ]}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal"
          />
        </div>

        {/* 4-column card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 max-w-7xl mx-auto">
          <FeatureCard1 />
          <FeatureCard2 />
          <FeatureCard3 />
          <FeatureCard4 />
        </div>
      </div>
    </section>
  )
}

// Card 1 - Video card
const FeatureCard1: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] rounded-xl md:rounded-2xl overflow-hidden relative group"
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
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/80 to-transparent">
        <p className="text-[#E1E0CC] text-sm md:text-base font-medium">Your creative canvas.</p>
      </div>
    </motion.div>
  )
}

// Card 2 - Project Storyboard
const FeatureCard2: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.15,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] bg-[#212121] rounded-xl md:rounded-2xl p-5 md:p-6 flex flex-col"
    >
      <div className="flex items-start justify-between mb-4 md:mb-6">
        <img
          src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
          alt="Storyboard icon"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover"
        />
        <span className="text-primary/50 text-xs md:text-sm">01</span>
      </div>
      
      <h3 className="text-[#E1E0CC] text-lg md:text-xl font-medium mb-4 md:mb-6">Project Storyboard.</h3>
      
      <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 flex-grow">
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Visual timeline with scene breakdowns</span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Asset organization and tagging</span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Collaborative annotation tools</span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Export to multiple formats</span>
        </li>
      </ul>

      <a href="#" className="inline-flex items-center gap-2 text-primary text-xs md:text-sm group">
        Learn more
        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </a>
    </motion.div>
  )
}

// Card 3 - Smart Critiques
const FeatureCard3: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.3,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] bg-[#212121] rounded-xl md:rounded-2xl p-5 md:p-6 flex flex-col"
    >
      <div className="flex items-start justify-between mb-4 md:mb-6">
        <img
          src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
          alt="Smart critiques icon"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover"
        />
        <span className="text-primary/50 text-xs md:text-sm">02</span>
      </div>
      
      <h3 className="text-[#E1E0CC] text-lg md:text-xl font-medium mb-4 md:mb-6">Smart Critiques.</h3>
      
      <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 flex-grow">
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">AI-powered composition analysis</span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Creative notes and suggestions</span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Tool integrations and workflows</span>
        </li>
      </ul>

      <a href="#" className="inline-flex items-center gap-2 text-primary text-xs md:text-sm group">
        Learn more
        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </a>
    </motion.div>
  )
}

// Card 4 - Immersion Capsule
const FeatureCard4: React.FC = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.45,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="lg:h-[480px] bg-[#212121] rounded-xl md:rounded-2xl p-5 md:p-6 flex flex-col"
    >
      <div className="flex items-start justify-between mb-4 md:mb-6">
        <img
          src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
          alt="Immersion capsule icon"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover"
        />
        <span className="text-primary/50 text-xs md:text-sm">03</span>
      </div>
      
      <h3 className="text-[#E1E0CC] text-lg md:text-xl font-medium mb-4 md:mb-6">Immersion Capsule.</h3>
      
      <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 flex-grow">
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Notification silencing mode</span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Ambient soundscapes generator</span>
        </li>
        <li className="flex items-start gap-3">
          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span className="text-gray-400 text-xs md:text-sm">Schedule syncing and focus blocks</span>
        </li>
      </ul>

      <a href="#" className="inline-flex items-center gap-2 text-primary text-xs md:text-sm group">
        Learn more
        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </a>
    </motion.div>
  )
}

export default Features
