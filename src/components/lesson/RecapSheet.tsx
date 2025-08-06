"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { BackButton } from '../ui/back-button'
import { CloseButton } from '../ui/close-button'

interface RecapSheetProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  content?: string
}

export function RecapSheet({ isOpen, onClose, title = "Recap", content }: RecapSheetProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`fixed inset-0 z-50 bg-primary-dark  pb-10 pt-20 w-full h-full`}
        >
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
            className="absolute top-8 left-6 z-20"
          >
            <CloseButton 
              onClick={onClose} 
            />
          </motion.div>
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-6 items-center justify-start text-white text-center w-full px-6 "
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4, ease: "easeOut" }}
              className="text-2xl w-full"
            >
              {title}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4, ease: "easeOut" }}
              className=" text-sm  w-full"
            >
              {content || "Review what you've learned in this lesson."}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
} 