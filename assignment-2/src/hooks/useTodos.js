// src/hooks/useTodos.js
import { useState } from 'react'

// todos 상태 + CRUD 로직을 캡슐화하는 커스텀 훅 (Step 2~5에서 구현)
export function useTodos() {
  const [todos, setTodos] = useState([])

  // TODO(Step 2): 추가
  const addTodo = (text, date, category) => {}

  // TODO(Step 2): 인라인 수정 모드 진입
  const toggleEditMode = (id) => {}

  // TODO(Step 2): 수정 저장
  const saveEditTodo = (id, newText) => {}

  // TODO(Step 2): 완료 토글
  const toggleCompleteTodo = (id) => {}

  // TODO(Step 2): 삭제
  const deleteTodo = (id) => {}

  return {
    todos,
    addTodo,
    toggleEditMode,
    saveEditTodo,
    toggleCompleteTodo,
    deleteTodo,
  }
}
