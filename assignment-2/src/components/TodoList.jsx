import TodoItem from './TodoItem'

// 필터링된 할 일 목록
export default function TodoList({ todos = [] }) {
  return (
    <ul className="space-y-2">
      <p className="text-gray-400">[TodoList 영역]</p>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
