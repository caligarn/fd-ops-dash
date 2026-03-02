import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Bot, User } from 'lucide-react';
import { useStrategyStore } from '../../store/useStrategyStore';

export function StrategyNotes() {
  const { notes, addNote, deleteNote } = useStrategyStore();
  const [newNote, setNewNote] = useState('');

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    addNote(newNote);
    setNewNote('');
  };

  return (
    <div>
      <form onSubmit={handleAddNote} className="flex gap-2 mb-4">
        <input
          className="retro-input text-sm"
          placeholder="Add a strategy note..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />
        <button type="submit" className="retro-btn-filled px-3 flex-shrink-0">
          <Plus size={14} />
        </button>
      </form>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {notes.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group flex items-start gap-3 p-3 bg-fd-gray-900/50 border border-fd-gray-800 hover:border-fd-gray-700 transition-colors"
          >
            <div className="flex-shrink-0 mt-0.5">
              {note.source === 'bot' ? (
                <Bot size={14} className="text-fd-orange" />
              ) : (
                <User size={14} className="text-fd-gray-600" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-fd-cream text-sm leading-relaxed">{note.content}</p>
              <span className="retro-mono text-fd-gray-700 text-[0.6rem] mt-1 block">
                {new Date(note.createdAt).toLocaleDateString()}
              </span>
            </div>
            <button
              onClick={() => deleteNote(note.id)}
              className="flex-shrink-0 text-fd-gray-700 hover:text-fd-red transition-colors opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={12} />
            </button>
          </motion.div>
        ))}
        {notes.length === 0 && (
          <p className="text-fd-gray-700 text-sm retro-mono text-center py-4">
            No strategy notes yet. Add some observations or let the bot help.
          </p>
        )}
      </div>
    </div>
  );
}
