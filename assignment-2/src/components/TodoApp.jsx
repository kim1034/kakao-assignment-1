// src/components/TodoApp.jsx
import { useState } from 'react'
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import FilterTabs from './FilterTabs'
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

  // ⭐ 추가: 필터 상태 (기본값 'all')
  const [filter, setFilter] = useState('all')

  // 임시: 오늘 날짜 (Step 4에서 selectedDate로 교체 예정)
  const today = new Date()
  const todayStr = formatDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  const handleAdd = (text, category) => {
    addTodo(text, todayStr, category)
  }

  // ⭐ 파생 상태: filter에 따라 걸러낸 새 배열 (원본 todos는 그대로!)
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted   // 진행중
    if (filter === 'completed') return todo.isCompleted // 완료
    return true                                         // 전체
  })

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold text-yellow-600 text-center">
        🟡 Todo Calendar
      </h1>

      <TodoInput onAdd={handleAdd} />

      {/* ⭐ 필터 탭 추가 */}
      <FilterTabs filter={filter} onChange={setFilter} />

      {/* ⭐ todos 대신 filteredTodos를 넘김 */}
      <TodoList
        todos={filteredTodos}
        onToggleComplete={toggleCompleteTodo}
        onToggleEdit={toggleEditMode}
        onSaveEdit={saveEditTodo}
        onDelete={deleteTodo}
      />
    </div>
  )
}
