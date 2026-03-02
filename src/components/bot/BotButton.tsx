import { motion, AnimatePresence } from 'framer-motion';
import { Bot } from 'lucide-react';
import { useBotStore } from '../../store/useBotStore';
import { BotPanel } from './BotPanel';

export function BotButton() {
  const { isOpen, toggleBot } = useBotStore();

  return (
    <>
      <AnimatePresence>
        {isOpen && <BotPanel />}
      </AnimatePresence>

      <motion.button
        onClick={toggleBot}
        className={`fixed bottom-6 right-6 w-12 h-12 flex items-center justify-center z-50 transition-all duration-200 ${
          isOpen
            ? 'bg-fd-gray-800 border border-fd-gray-700 text-fd-cream'
            : 'bg-fd-orange text-fd-black pulse-glow'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title={isOpen ? 'Close bot' : 'Open Strategy Bot'}
      >
        <Bot size={20} />
      </motion.button>

      {/* Initial attention grabber */}
      {!isOpen && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 0.4 }}
          className="fixed bottom-[4.5rem] right-6 z-50"
        >
          <div className="bg-fd-gray-900 border border-fd-gray-800 px-3 py-2 text-xs text-fd-cream retro-mono relative">
            Need strategy help?
            <div className="absolute -bottom-1 right-4 w-2 h-2 bg-fd-gray-900 border-r border-b border-fd-gray-800 rotate-45" />
          </div>
        </motion.div>
      )}
    </>
  );
}
