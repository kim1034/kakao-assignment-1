// src/hooks/useTodos.js
import { useState } from 'react'

export function useTodos() {
  const [todos, setTodos] = useState([])

  // 추가: 새 객체를 만들어 기존 배열 뒤에 붙임
  const addTodo = (text, date, category) => {
    const newTodo = {
      id: Date.now(),
      text,
      date,
      category,
      isCompleted: false,
      isEditing: false,
    }
    setTodos((prev) => [...prev, newTodo])
  }

  // 인라인 수정 모드 진입
  const toggleEditMode = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isEditing: true } : t))
    )
  }

  // 수정 저장
  const saveEditTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, text: newText, isEditing: false } : t
      )
    )
  }

  // 완료 토글
  const toggleCompleteTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
      )
    )
  }

  // 삭제
  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return {
    todos,
    addTodo,
    toggleEditMode,
    saveEditTodo,
    toggleCompleteTodo,
    deleteTodo,
  }
}
