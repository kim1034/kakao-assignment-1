import Calendar from './Calendar'
import TodoInput from './TodoInput'
import FilterTabs from './FilterTabs'
import TodoList from './TodoList'
import { useTodos } from '../hooks/useTodos'

export default function TodoApp() {
  // 중앙에서 todos 상태/로직을 관리 (지금은 껍데기)
  const { todos } = useTodos()

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold text-yellow-600 text-center">
        🟡 Todo Calendar
      </h1>

      <Calendar />
      <TodoInput />
      <FilterTabs />
      <TodoList todos={todos} />
    </div>
  )
}
