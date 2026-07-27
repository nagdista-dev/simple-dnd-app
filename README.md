# React DnD Kit Users List

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/DnD_Kit-6-FF6B6B?style=for-the-badge" alt="DnD Kit" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=for-the-badge" alt="License" />
</p>

A simple drag-and-drop user list built with **React**, **Tailwind CSS**, and **@dnd-kit**. Users can be reordered vertically using smooth drag-and-drop interactions.

## Features

- Drag & drop reordering (vertical list)
- Smooth animations during drag
- Clean UI with Tailwind CSS
- Modular component structure
- Built using modern DnD library (`@dnd-kit`)

## Tech Stack

- React 19
- Tailwind CSS 4
- @dnd-kit/core
- @dnd-kit/sortable
- @dnd-kit/utilities

## Getting Started

```bash
git clone https://github.com/nagdista-dev/simple-dnd-app.git
cd simple-dnd-app
npm install
npm run dev
```

Open `http://localhost:5173`.

## Project Structure

```
src/
├── components/
│   ├── UsersList.jsx
│   └── UserItem.jsx
├── data.js
├── App.jsx
└── index.css
```

## How It Works

1. The list of users is stored in React state
2. `DndContext` handles drag lifecycle
3. `SortableContext` defines sortable items
4. `useSortable` enables drag behavior for each item
5. `arrayMove()` updates the array order after drag ends
6. `restrictToVerticalAxis` keeps movement vertical only

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
