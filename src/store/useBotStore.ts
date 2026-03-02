import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { BotMessage, BotAction } from '../types';
import { generateId } from '../utils/id';

interface BotState {
  isOpen: boolean;
  messages: BotMessage[];
  toggleBot: () => void;
  openBot: () => void;
  closeBot: () => void;
  addBotMessage: (content: string, actions?: BotAction[]) => void;
  addUserMessage: (content: string) => void;
  applyAction: (messageId: string, actionIndex: number) => void;
  clearMessages: () => void;
}

export const useBotStore = create<BotState>()(
  persist(
    (set) => ({
      isOpen: false,
      messages: [],
      toggleBot: () => set((state) => ({ isOpen: !state.isOpen })),
      openBot: () => set({ isOpen: true }),
      closeBot: () => set({ isOpen: false }),
      addBotMessage: (content, actions) =>
        set((state) => ({
          messages: [
            ...state.messages,
            {
              id: generateId(),
              role: 'bot',
              content,
              timestamp: new Date().toISOString(),
              actions,
            },
          ],
        })),
      addUserMessage: (content) =>
        set((state) => ({
          messages: [
            ...state.messages,
            {
              id: generateId(),
              role: 'user',
              content,
              timestamp: new Date().toISOString(),
            },
          ],
        })),
      applyAction: (messageId, actionIndex) =>
        set((state) => ({
          messages: state.messages.map((m) => {
            if (m.id === messageId && m.actions) {
              const newActions = [...m.actions];
              newActions[actionIndex] = { ...newActions[actionIndex], applied: true };
              return { ...m, actions: newActions };
            }
            return m;
          }),
        })),
      clearMessages: () => set({ messages: [] }),
    }),
    { name: 'fd-ops-bot' }
  )
);
