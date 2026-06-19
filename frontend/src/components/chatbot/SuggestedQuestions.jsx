import { motion } from 'framer-motion'

const suggestions = [
  'What services does TP offer?',
  'How can I apply for a job at TP?',
  'What is TP.ai FAB Suite?',
  'Which industries does TP serve?',
  'How can I contact TP?',
  "What is TP's AI strategy?",
]

export default function SuggestedQuestions({ onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-3"
    >
      <p className="text-xs text-gray-400 font-medium mb-2 px-1">Try asking:</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((q) => (
          <button
            key={q}
            onClick={() => onSelect(q)}
            className="text-xs bg-white border border-gray-200 text-tp-text hover:border-tp-red/40 hover:text-tp-red hover:bg-red-50 px-3 py-1.5 rounded-full transition-all text-left"
          >
            {q}
          </button>
        ))}
      </div>
    </motion.div>
  )
}
