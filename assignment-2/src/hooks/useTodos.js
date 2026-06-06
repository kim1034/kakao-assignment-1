// src/hooks/useTodos.js
import { useState, useEffect } from "react";

const STORAGE_KEY = "todos"; // localStorage 키

export function useTodos() {
  // ⭐ 초기값을 함수로: 첫 렌더 때 딱 1번 localStorage에서 읽음
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("localStorage 불러오기 실패:", e);
      return [];
    }
  });

  // ⭐ todos가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error("localStorage 저장 실패:", e);
    }
  }, [todos]); // 의존성 배열: todos가 바뀔 때만 실행

  // ---- 이하 CRUD는 기존과 동일 ----
  const addTodo = (text, date, category) => {
    const newTodo = {
      id: Date.now(),
      text,
      date,
      category,
      isCompleted: false,
      isEditing: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleEditMode = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isEditing: true } : t)),
    );
  };

  const saveEditTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, text: newText, isEditing: false } : t,
      ),
    );
  };

  const toggleCompleteTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    todos,
    addTodo,
    toggleEditMode,
    saveEditTodo,
    toggleCompleteTodo,
    deleteTodo,
  };
}
