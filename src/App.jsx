import React, { useState } from "react";
import UsersList from "./components/UsersList";
import { DndContext } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { dummyUsersData } from "./data";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";

export default function App() {
  // !DATA
  const [users, setUsers] = useState(dummyUsersData);

  // @HANDLE ON DRAG START
  const handleOnDragEnd = (e) => {
    const { active, over } = e;
    // console.log("Drag Starting");
    // console.log(`Active`, active);
    // console.log(`Over`, over);
    // const activeID = active.id;
    // const overID = over.id;
    // console.log(`Active ID : ${activeID} , Over ID ${overID}`);
    // @RETURN
    if (!over) return;
    setUsers((prev) => {
      const oldIndex = prev.findIndex((u) => u.id === active.id);
      const newIndex = prev.findIndex((u) => u.id === over?.id);

      return arrayMove(prev, oldIndex, newIndex);
    });
  };

  // !RETURN
  return (
    <div className="p-5">
      {/* @DRAG & DROP WILL MAKE INSIDE IT */}
      <DndContext
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleOnDragEnd}
      >
        <UsersList users={users} />
      </DndContext>
    </div>
  );
}
