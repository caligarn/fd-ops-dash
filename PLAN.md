# FD Ops Dash - Task Manager & Strategy Dashboard
## Fantastic Day Operations Dashboard

---

## Brand Identity
- **Primary Background**: Deep black (#0A0A0A, #111111)
- **Accent**: Bold orange (#FF6B00, #FF8C00 gradient range)
- **Secondary**: Warm amber (#FFB347), burnt sienna (#CC5500)
- **Text**: Off-white (#F5F0E8) with vintage cream tones
- **Muted**: Dark grays (#1A1A1A, #2A2A2A, #3A3A3A)
- **Aesthetic**: 1970s retro magazine, scratchy/electric textures, grain overlays, bold editorial typography
- **Fonts**: Display headings in a bold retro serif (Space Grotesk / Playfair Display), body in clean sans (Inter)
- **Vibe**: Hip, premium, cool — like a vintage music magazine meets modern ops tool

---

## Tech Stack
- **Framework**: React 18 + TypeScript
- **Build**: Vite
- **Styling**: Tailwind CSS + custom CSS (grain textures, retro effects)
- **State**: Zustand (lightweight, simple)
- **Persistence**: LocalStorage (MVP) — easy to upgrade to API later
- **Animations**: Framer Motion (smooth transitions, bot popup)
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Space Grotesk + Inter)

---

## Architecture & Pages

### Layout
```
┌─────────────────────────────────────────────────────────┐
│  TOP BAR: fantastic.day logo  |  Year selector  | Nav   │
├────────────┬────────────────────────────────────────────┤
│            │                                            │
│  SIDEBAR   │           MAIN CONTENT AREA               │
│            │                                            │
│  - Goals   │   (switches based on active view)         │
│  - Projects│                                            │
│  - Strategy│                                            │
│  - Archive │                                            │
│            │                                            │
├────────────┴────────────────────────────────────────────┤
│                                              [🤖 Bot]   │
└─────────────────────────────────────────────────────────┘
```

### Views

#### 1. **Goals View** (Yearly Overview)
- Big editorial-style cards for each high-level goal
- Progress rings/bars with vintage styling
- Status indicators (On Track / At Risk / Behind)
- Each goal links to its related projects
- Drag to reorder priority

#### 2. **Projects View** (The Big Initiatives)
- Magazine-style grid/list of projects
- Each project card shows: name, status, progress, linked goal, task count
- Click to expand into full project detail with task breakdown
- Kanban-style columns OR list view toggle

#### 3. **Tasks & Sub-tasks View** (Drill-down)
- Nested task structure (task → sub-tasks)
- Status: Not Started / In Progress / Blocked / Done
- Priority levels with orange intensity indicators
- Assignable tags/categories
- Inline editing

#### 4. **Strategy View** (Big Picture)
- Timeline/roadmap visualization
- Goal → Project → Task hierarchy tree
- Notes/observations panel
- "State of the Union" summary card
- Adjustable based on bot conversations

### 5. **Strategy Bot (Clippy-style)**
- Fixed bottom-right corner button (pulsing orange glow)
- Expands into chat panel
- Asks probing questions like:
  - "How's Project X going? Any blockers?"
  - "Should we reprioritize Goal Y given recent changes?"
  - "I noticed Task Z has been stuck — want to break it down further?"
- User responses trigger dynamic updates:
  - Reorder priorities
  - Add/modify tasks
  - Update project statuses
  - Adjust strategy notes
- Retro terminal/typewriter aesthetic for the chat
- Pre-programmed question flows + free-form input

---

## Data Model

```typescript
interface Goal {
  id: string;
  title: string;
  description: string;
  year: number;
  status: 'on-track' | 'at-risk' | 'behind' | 'completed';
  progress: number; // 0-100, computed from projects
  order: number;
  createdAt: string;
  updatedAt: string;
}

interface Project {
  id: string;
  goalId: string;
  title: string;
  description: string;
  status: 'planning' | 'active' | 'paused' | 'completed' | 'archived';
  progress: number; // 0-100, computed from tasks
  tags: string[];
  order: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

interface Task {
  id: string;
  projectId: string;
  parentTaskId: string | null; // null = top-level task, string = sub-task
  title: string;
  description: string;
  status: 'not-started' | 'in-progress' | 'blocked' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  tags: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

interface StrategyNote {
  id: string;
  content: string;
  linkedGoalId?: string;
  linkedProjectId?: string;
  source: 'manual' | 'bot';
  createdAt: string;
}

interface BotConversation {
  id: string;
  messages: BotMessage[];
  actions: BotAction[]; // changes made as result of conversation
  createdAt: string;
}
```

---

## File Structure

```
fd-ops-dash/
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── vite.config.ts
├── public/
│   └── fd-logo.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css              # Global styles, grain texture, retro effects
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopBar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Layout.tsx
│   │   ├── goals/
│   │   │   ├── GoalCard.tsx
│   │   │   ├── GoalList.tsx
│   │   │   └── GoalForm.tsx
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectList.tsx
│   │   │   ├── ProjectDetail.tsx
│   │   │   └── ProjectForm.tsx
│   │   ├── tasks/
│   │   │   ├── TaskItem.tsx
│   │   │   ├── TaskList.tsx
│   │   │   ├── SubTaskList.tsx
│   │   │   └── TaskForm.tsx
│   │   ├── strategy/
│   │   │   ├── StrategyView.tsx
│   │   │   ├── HierarchyTree.tsx
│   │   │   └── StrategyNotes.tsx
│   │   ├── bot/
│   │   │   ├── BotButton.tsx
│   │   │   ├── BotPanel.tsx
│   │   │   ├── BotMessage.tsx
│   │   │   └── botLogic.ts
│   │   └── ui/
│   │       ├── ProgressRing.tsx
│   │       ├── StatusBadge.tsx
│   │       ├── GrainOverlay.tsx
│   │       ├── RetroButton.tsx
│   │       └── Modal.tsx
│   ├── store/
│   │   ├── useGoalStore.ts
│   │   ├── useProjectStore.ts
│   │   ├── useTaskStore.ts
│   │   ├── useStrategyStore.ts
│   │   ├── useBotStore.ts
│   │   └── useViewStore.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── id.ts
│   │   └── storage.ts
│   └── data/
│       └── sampleData.ts       # Starter data to show off the UI
```

---

## Implementation Phases

### Phase 1: Foundation (scaffold + branding)
1. Initialize Vite + React + TypeScript project
2. Install dependencies (tailwind, zustand, framer-motion, lucide-react)
3. Set up Tailwind with custom theme (FD colors, fonts, retro tokens)
4. Create global CSS (grain overlay, texture effects, retro typography)
5. Build Layout shell (TopBar, Sidebar, main content area)
6. FD logo/branding in header

### Phase 2: Core Data & Goals
7. Define TypeScript types
8. Build Zustand stores with localStorage persistence
9. Goals view — create, edit, delete, reorder goals
10. Goal cards with retro magazine styling + progress indicators

### Phase 3: Projects & Tasks
11. Projects view — grid/list of projects linked to goals
12. Project detail view with task breakdown
13. Task management — CRUD, nesting (sub-tasks), status updates
14. Inline editing and drag-to-reorder

### Phase 4: Strategy View
15. Hierarchy tree visualization (Goal → Project → Task)
16. Strategy notes panel
17. "State of the Union" summary

### Phase 5: Strategy Bot
18. Bot button with pulsing orange glow animation
19. Chat panel with retro terminal aesthetic
20. Question flow engine (contextual questions based on data state)
21. Action system — bot suggestions that modify dashboard data
22. Conversation history

### Phase 6: Polish
23. Animations and transitions (Framer Motion)
24. Responsive design
25. Sample data for demo
26. Final visual polish and texture refinements

---

## Key Design Details

### Retro 70s Texture Effects
- CSS grain/noise overlay on backgrounds
- Slight letterpress effect on headings
- Warm color temperature throughout
- Halftone dot patterns as decorative elements
- Vintage paper texture on cards
- Bold, chunky borders

### Bot Personality
- Friendly but sharp — like a cool creative director
- Uses casual but professional language
- Asks strategic questions, not just status updates
- Can suggest reprioritization, task breakdown, goal adjustment
- Typewriter-style text animation in chat

---

*Ready to build. Phase 1 first — let's lay the foundation.*
