// src/components/TodoApp.jsx
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import { useTodos } from '../hooks/useTodos'
import { formatDate } from '../utils/date'

export default function TodoApp() {
  const {
    todos,
    addTodo,
    toggleEditMode,
    saveEditTodo,
    toggleCompleteTodo,
    deleteTodo,
  } = useTodos()

  // 임시: 오늘 날짜 (Step 4에서 selectedDate로 교체 예정)
  const today = new Date()
  const todayStr = formatDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  // TodoInput에서 (text, category)를 받아 date를 채워 addTodo 호출
  const handleAdd = (text, category) => {
    addTodo(text, todayStr, category)
  }

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold text-yellow-600 text-center">
        🟡 Todo Calendar
      </h1>

      <TodoInput onAdd={handleAdd} />

      <TodoList
        todos={todos}
        onToggleComplete={toggleCompleteTodo}
        onToggleEdit={toggleEditMode}
        onSaveEdit={saveEditTodo}
        onDelete={deleteTodo}
      />
    </div>
  )
}
