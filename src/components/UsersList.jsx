import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import React from "react";
import UserItem from "./UserItem";

export default function UsersList({ users }) {
  return (
    <div className="w-full min-h-150 bg-gray-800 p-5 rounded">
      <h1 className="text-3xl border-b p-2 m-2">Users List</h1>

      <ul>
        <SortableContext
          items={users ? users.map(user => user.id) : []}
          strategy={verticalListSortingStrategy}
        >
          {users?.map((user) => (
            <UserItem key={user.id} user={user} />
          ))}
        </SortableContext>
      </ul>
    </div>
  );
}