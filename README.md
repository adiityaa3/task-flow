# 🚀 Task Management App (Kanban + List + Timeline)

A modern task management application built with **React + TypeScript + Zustand**, featuring multiple views and a custom drag-and-drop system.

---

## ✨ Features

### 🧩 Core Features

* 📋 Kanban Board (Drag & Drop)
* 📑 List View with Sorting
* 📅 Timeline (Gantt-style view)
* 🔍 Task Filtering
* 👥 User Presence Indicators

---

### 🎯 Advanced Features

* 🖱️ Custom Drag & Drop (built from scratch using Pointer Events)
* ⚡ Global State Management using Zustand
* 🔄 Real-time UI updates
* 📊 Sorting (Title, Priority, Due Date)
* ⏳ Overdue & Due Today indicators

---

## 🛠️ Tech Stack

* **Frontend:** React + TypeScript
* **State Management:** Zustand
* **Styling:** Tailwind CSS
* **Architecture:** Component-based + Hooks

---

## 🧠 Key Concepts Implemented

### 1. Custom Drag-and-Drop System

* Built without external libraries
* Uses:

  * Pointer Events (`pointerdown`, `pointermove`, `pointerup`)
  * `elementFromPoint` for drop detection
  * DOM cloning for drag preview

---

### 2. Global State Management (Zustand)

* Centralized store for:

  * Tasks
  * Filters
  * View state
* Eliminates prop drilling
* Simple and scalable architecture

---

### 3. Multiple Views

#### 📋 Kanban Board

* Tasks grouped by status:

  * `todo`
  * `in-progress`
  * `in-review`
  * `done`
* Drag tasks between columns

#### 📑 List View

* Table layout
* Sort by:

  * Title
  * Priority
  * Due Date
* Inline status editing

#### 📅 Timeline View

* Visual task duration
* Date-based positioning
* Gantt-style layout

---

## 📂 Project Structure

```
src/
├── components/
│   ├── kanban/
│   │   ├── Board.tsx
│   │   ├── Column.tsx
│   │   └── Card.tsx
│   ├── List/
│   │   └── ListView.tsx
│   ├── Timeline/
│   │   └── Timeline.tsx
│   └── common/
│       ├── Avatar.tsx
│       ├── PresenceBar.tsx
│       └── Filters.tsx
├── hooks/
│   ├── useDrag.ts
│   ├── usePresence.ts
│   └── useVirtualScroll.ts
├── store/
│   └── useTaskStore.ts
├── utils/
│   ├── date.ts
│   └── generateTasks.ts
├── types/
│   └── types.ts
└── App.tsx
```

---

## ⚙️ Installation & Setup

```bash
# Clone repo
git clone https://github.com/your-username/your-repo.git

# Install dependencies
npm install

# Run the app
npm run dev
```

---

## 🧪 How Drag & Drop Works

1. User presses on a task card
2. A clone of the card is created
3. Pointer movement updates clone position
4. Detects column using `elementFromPoint`
5. On release:

   * Updates task status in Zustand store
   * UI re-renders automatically

---

## 📌 Future Improvements

* 🔁 Drag sorting within columns
* 📱 Mobile touch optimization
* ♿ Accessibility (keyboard drag support)
* 💾 Persist state (localStorage / backend)
* 🌐 Real-time collaboration (WebSockets)

---

## 💼 Resume Highlight

> Built a fully functional task management system with a custom drag-and-drop engine using Pointer Events and Zustand for global state management.

---

## 🤝 Contributing

Feel free to fork and improve the project!

---

## 📜 License

This project is open-source and available under the MIT License.
