// src/hooks/useLocalStorage.js
import { useState, useEffect } from "react";

// localStorage와 동기화되는 state 훅 (Step 5에서 구현 예정)
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);

  // TODO(Step 5): 초기 로드 시 localStorage에서 복원
  // TODO(Step 5): value 변경 시 localStorage에 저장

  return [value, setValue];
}
