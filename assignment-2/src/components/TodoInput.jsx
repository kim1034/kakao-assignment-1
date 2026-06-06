// src/components/TodoInput.jsx
import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("personal");

  const handleAdd = () => {
    // 빈 입력값 검증
    if (text.trim() === "") {
      alert("할 일 내용을 작성해주세요!");
      return;
    }
    onAdd(text.trim(), category);
    setText(""); // 입력창 비우기
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    // date는 step4에서 sleectedDate를 추가
    <div className="flex gap-2 border p-3 rounded">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="할 일을 입력하세요"
        className="flex-1 border rounded px-2 py-1"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="personal">개인</option>
        <option value="study">공부</option>
        <option value="etc">기타</option>
      </select>
      <button
        onClick={handleAdd}
        className="bg-yellow-500 text-white px-4 py-1 rounded hover:bg-yellow-600"
      >
        추가
      </button>
    </div>
  );
}
