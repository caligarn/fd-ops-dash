import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Send, Trash2 } from 'lucide-react';
import { useBotStore } from '../../store/useBotStore';
import { useGoalStore } from '../../store/useGoalStore';
import { useProjectStore } from '../../store/useProjectStore';
import { useTaskStore } from '../../store/useTaskStore';
import { useStrategyStore } from '../../store/useStrategyStore';
import { BotMessage } from './BotMessage';
import { generateBotResponse, getGreeting } from './botLogic';

export function BotPanel() {
  const { isOpen, closeBot, messages, addBotMessage, addUserMessage, applyAction, clearMessages } = useBotStore();
  const { goals, updateGoal } = useGoalStore();
  const { projects, updateProject } = useProjectStore();
  const { tasks, updateTask } = useTaskStore();
  const { addNote } = useStrategyStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const state = { goals, projects, tasks };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(getGreeting(state));
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    addUserMessage(input);
    const response = generateBotResponse(input, state);
    setTimeout(() => {
      addBotMessage(response.message, response.actions);
    }, 400);
    setInput('');
  };

  const handleApplyAction = (messageId: string, actionIndex: number) => {
    const message = messages.find((m) => m.id === messageId);
    if (!message?.actions) return;

    const action = message.actions[actionIndex];
    const payload = action.payload as Record<string, string>;

    switch (action.type) {
      case 'update-goal':
        updateGoal(payload.goalId, { status: payload.status as Goal['status'] });
        addNote(`Bot action: ${action.description}`, payload.goalId, undefined, 'bot');
        break;
      case 'update-project':
        updateProject(payload.projectId, { status: payload.status as Project['status'] });
        addNote(`Bot action: ${action.description}`, undefined, payload.projectId, 'bot');
        break;
      case 'update-task':
        updateTask(payload.taskId, { status: payload.status as Task['status'] });
        break;
    }

    applyAction(messageId, actionIndex);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-20 right-6 w-96 h-[520px] bg-fd-dark border border-fd-gray-800 shadow-2xl shadow-black/50 flex flex-col z-50"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-fd-gray-800 bg-fd-gray-900">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-fd-orange rounded-full pulse-glow" />
          <span className="retro-heading text-fd-cream text-xs">Strategy Bot</span>
          <span className="retro-mono text-fd-gray-700 text-[0.55rem]">v1.0</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={clearMessages}
            className="p-1.5 text-fd-gray-600 hover:text-fd-orange transition-colors"
            title="Clear chat"
          >
            <Trash2 size={13} />
          </button>
          <button
            onClick={closeBot}
            className="p-1.5 text-fd-gray-600 hover:text-fd-cream transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <BotMessage key={msg.id} message={msg} onApplyAction={handleApplyAction} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-fd-gray-800 bg-fd-gray-900">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            className="retro-input text-sm py-2"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button
            onClick={handleSend}
            className="retro-btn-filled px-3 flex-shrink-0"
          >
            <Send size={14} />
          </button>
        </div>
        <p className="retro-mono text-fd-gray-700 text-[0.55rem] mt-1.5 text-center">
          Try "help" to see what I can do
        </p>
      </div>
    </motion.div>
  );
}

// Type imports needed for action handling
import type { Goal, Project, Task } from '../../types';
