# 📝 To-Do List App

A modern, fully client-side To-Do List application built with **React** and **Material UI**, featuring an Arabic (RTL) user interface. State is managed using the **useReducer + Context API** pattern (no Redux), with persistent storage handled via **localStorage**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-9-007FFF?logo=mui&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2023-F7DF1E?logo=javascript&logoColor=black)
![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?logo=netlify&logoColor=white)](https://todolistmrg.netlify.app/)

**🔗 Live Demo:** [todolistmrg.netlify.app](https://todolistmrg.netlify.app/)

---

## 📖 Overview

This project is a task management app that lets users **add, edit, delete, and mark tasks as complete**, with tab-based filtering (All / Completed / Pending). It was built as a hands-on exercise to practice React's core state-management patterns — moving beyond `useState` into `useReducer` combined with the Context API for global state sharing across components.

## ✨ Features

- ✅ **Add / Edit / Delete** tasks with title and description
- ☑️ **Mark tasks as done** with a single click
- 🗂️ **Filter tasks** by status via tabs: All, Completed, Pending
- 💬 **Toast notifications** for every action (add, edit, delete, toggle)
- 💾 **Persistent storage** — tasks are saved to `localStorage` and survive page reloads
- 🎨 **Custom Material UI theme** with a right-to-left (RTL) Arabic interface
- 🪟 **Confirmation modals** for editing and deleting tasks

## 🏗️ Architecture & Technical Highlights

- **State Management:** `useReducer` for predictable state transitions, combined with **React Context API** (`TaskContext`) to share state and dispatch across the component tree without prop drilling.
- **Separation of Concerns:** A dedicated `ToastContext` handles UI feedback independently from task logic, keeping components focused on a single responsibility.
- **Reducer Pattern:** All task operations (`added`, `checked`, `updated`, `deleted`, `get`) are centralized in a single reducer function, making state changes predictable and easy to trace.
- **Client-Side Persistence:** Tasks are synced to `localStorage` on every state mutation and rehydrated on app load — no backend required.
- **Component-Based Design:** UI is broken down into small, reusable components (`Header`, `Footer`, `TasksList`, `Task`, `EditModal`, `DeleteModal`).

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Library** | React 19 |
| **Build Tool** | Vite 8 |
| **UI Framework** | Material UI (MUI) 9 |
| **Styling** | Emotion (CSS-in-JS), custom CSS |
| **State Management** | React `useReducer` + Context API |
| **Persistence** | Browser `localStorage` |
| **Linting** | ESLint 10 with React Hooks & React Refresh plugins |
| **Language** | JavaScript (JSX) |

## 📂 Project Structure

```
src/
├── Context/
│   ├── TaskContext.jsx      # Global task state context
│   └── ToastContext.jsx     # Toast notification provider
├── Reducers/
│   └── TaskReducer.jsx      # Centralized task state logic
├── TodoListComponents/
│   ├── TodoList.jsx         # Main container with tabs
│   ├── TasksList.jsx        # Filtered task rendering
│   ├── Task.jsx             # Single task item
│   ├── EditModel.jsx        # Edit task modal
│   ├── DeleteModal.jsx      # Delete confirmation modal
│   ├── Header.jsx           # Reusable header
│   └── Footer.jsx           # Add-task input bar
├── MySnackBar.jsx           # Toast notification component
└── App.jsx                  # Root component & theme setup
```

## 🚀 Getting Started

> 💡 Want to try it without installing anything? Check out the **[live demo](https://todolistmrg.netlify.app/)**.

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/King-MRG1/To-Do-List-App.git

# Navigate to the project directory
cd To-Do-List-App

# Install dependencies
npm install

# Run the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with HMR |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

## 🔮 Possible Future Improvements

- Migrate persistence layer to a real backend API (e.g., ASP.NET Core + SQL Server)
- Add task due dates and priority levels
- Add unit tests (Vitest / React Testing Library)
- Add drag-and-drop task reordering
- Support for both English and Arabic (i18n)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

*Built as a practice project to master React's `useReducer` + Context API pattern for state management.*
