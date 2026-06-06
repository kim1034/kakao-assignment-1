// src/components/TodoApp.jsx
import { useState } from 'react'
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import FilterTabs from './FilterTabs'
import Calendar from './Calendar'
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

  const [filter, setFilter] = useState('all')

  // ⭐ 임시 todayStr → selectedDate 상태로 변경 (기본값: 오늘)
  const today = new Date()
  const [selectedDate, setSelectedDate] = useState(
    formatDate(today.getFullYear(), today.getMonth(), today.getDate())
  )

  // ⭐ 추가 시 selectedDate 날짜로 저장
  const handleAdd = (text, category) => {
    addTodo(text, selectedDate, category)
  }

  // ⭐ 파생 상태: 선택된 날짜 + 필터 둘 다 적용
  const filteredTodos = todos
    .filter((todo) => todo.date === selectedDate) // 1) 선택된 날짜만
    .filter((todo) => {                           // 2) 상태 필터
      if (filter === 'active') return !todo.isCompleted
      if (filter === 'completed') return todo.isCompleted
      return true
    })

  const activeCount = todos.filter(
    (t) => t.date === selectedDate && !t.isCompleted
  ).length

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold text-yellow-600 text-center">
        🟡 Todo Calendar
      </h1>

      {/* ⭐ 캘린더 추가 */}
      <Calendar
        todos={todos}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      {/* 선택된 날짜 표시 */}
      <p className="text-center text-gray-600 font-medium">
        📅 {selectedDate}
      </p>

      <TodoInput onAdd={handleAdd} />

      <FilterTabs filter={filter} onChange={setFilter} />

      <p className="text-center text-sm text-gray-500">
        남은 할 일: {activeCount}개
      </p>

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
