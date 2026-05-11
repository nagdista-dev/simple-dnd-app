Here’s a clean, professional GitHub README for your project 👇

---

# React DnD Kit Users List

A simple drag-and-drop user list built with **React**, **TypeScript-ready structure**, **Tailwind CSS**, and **@dnd-kit**.
Users can be reordered vertically using smooth drag-and-drop interactions.

---

## 🚀 Features

* Drag & drop reordering (vertical list)
* Smooth animations during drag
* Clean UI with Tailwind CSS
* Modular component structure
* Built using modern DnD library (`@dnd-kit`)

---

## 🛠️ Tech Stack

* React
* Tailwind CSS
* @dnd-kit/core
* @dnd-kit/sortable
* @dnd-kit/utilities

---

## 📁 Project Structure

```
src/
 ├── components/
 │    ├── UsersList.jsx
 │    └── UserItem.jsx
 ├── data.js
 ├── App.jsx
 └── index.css
```

---

## ⚙️ Installation

Clone the project:

```bash
git clone https://github.com/your-username/your-repo-name.git
```

Go to project directory:

```bash
cd your-repo-name
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Run the Project

```bash
npm run dev
```

Then open:

```
http://localhost:5173
```

---

## 🧠 How It Works

* The list of users is stored in React state.
* `DndContext` handles drag lifecycle.
* `SortableContext` defines sortable items.
* `useSortable` enables drag behavior for each item.
* `arrayMove()` updates the array order after drag ends.
* `restrictToVerticalAxis` keeps movement vertical only.

---

## 📌 Key Logic

### Reordering Items

When dragging ends:

* Get dragged item (`active.id`)
* Get target position (`over.id`)
* Find their indexes
* Reorder using `arrayMove`

---

## 🎯 What I Learned

* How to use `@dnd-kit` for sortable lists
* Managing state during drag events
* Working with `useSortable` hook
* Improving UI interaction with smooth drag UX

---

## 📷 Preview

![alt text](image.png)
---

## 📄 License

This project is open source and available under the MIT License.

---

If you want, I can also:

* Add a **professional banner**
* Convert it into a **fancy README with badges**
* Or optimize it for **portfolio presentation**

Just tell me 👍
