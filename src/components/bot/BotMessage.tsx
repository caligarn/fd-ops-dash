import { motion } from 'framer-motion';
import { Bot, User, Zap } from 'lucide-react';
import type { BotMessage as BotMessageType } from '../../types';

interface BotMessageProps {
  message: BotMessageType;
  onApplyAction?: (messageId: string, actionIndex: number) => void;
}

export function BotMessage({ message, onApplyAction }: BotMessageProps) {
  const isBot = message.role === 'bot';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-2.5 ${isBot ? '' : 'flex-row-reverse'}`}
    >
      <div
        className={`w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-sm ${
          isBot ? 'bg-fd-orange/20' : 'bg-fd-gray-800'
        }`}
      >
        {isBot ? (
          <Bot size={13} className="text-fd-orange" />
        ) : (
          <User size={13} className="text-fd-gray-600" />
        )}
      </div>

      <div className={`flex-1 min-w-0 ${isBot ? '' : 'text-right'}`}>
        <div
          className={`inline-block p-2.5 text-sm leading-relaxed max-w-full ${
            isBot
              ? 'bg-fd-gray-900 border border-fd-gray-800 text-fd-cream'
              : 'bg-fd-orange/10 border border-fd-orange/20 text-fd-cream'
          }`}
          style={{ whiteSpace: 'pre-wrap' }}
        >
          {message.content}
        </div>

        {message.actions && message.actions.length > 0 && (
          <div className="mt-2 space-y-1.5">
            {message.actions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => !action.applied && onApplyAction?.(message.id, idx)}
                disabled={action.applied}
                className={`flex items-center gap-2 text-xs w-full p-2 border transition-all ${
                  action.applied
                    ? 'border-fd-green/30 bg-fd-green/5 text-fd-green cursor-default'
                    : 'border-fd-orange/30 bg-fd-orange/5 text-fd-orange hover:bg-fd-orange/10 cursor-pointer'
                }`}
              >
                <Zap size={11} />
                <span className="retro-mono text-[0.7rem]">{action.description}</span>
                {action.applied && (
                  <span className="ml-auto text-[0.6rem] retro-subheading">Applied</span>
                )}
              </button>
            ))}
          </div>
        )}

        <div className="mt-1">
          <span className="retro-mono text-fd-gray-700 text-[0.55rem]">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
