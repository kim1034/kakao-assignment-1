// src/components/TodoList.jsx
import TodoItem from "./TodoItem";

export default function TodoList({
  todos = [],
  onToggleComplete,
  onToggleEdit,
  onSaveEdit,
  onDelete,
}) {
  // 빈 상태 처리 부분이 없어 구현 해봤습니다.
  if (todos.length === 0) {
    return (
      <p className="text-center text-gray-400 py-4">
        할 일이 없습니다. 추가해보세요! ✏️
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onToggleEdit={onToggleEdit}
          onSaveEdit={onSaveEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
