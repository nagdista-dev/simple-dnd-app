import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import React from "react";

export default function UserItem({ user }) {
  // @USE SORTABLE
  const { setNodeRef, attributes, listeners, transform, transition } =
    useSortable({
      id: user.id,
    });
  //   @STYLE
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  // !RETURN
  return (
    <li
      ref={setNodeRef}
      style={style}
      className="p-5 m-5 bg-gray-500 rounded flex items-center justify-between "
    >
      <h3 className="font-bold">{user.name}</h3>
      <button
        className="cursor-move px-5 py-2 bg-black rounded-md"
        {...attributes}
        {...listeners}
      >
        Move
      </button>
    </li>
  );
}
