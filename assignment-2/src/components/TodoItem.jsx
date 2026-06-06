// src/components/TodoItem.jsx
import { useState } from 'react'
import CategoryBadge from './CategoryBadge'

export default function TodoItem({
  todo,
  onToggleComplete,
  onToggleEdit,
  onSaveEdit,
  onDelete,
}) {
  // 수정 모드 입력값을 로컬 state로 관리 (수정중 타이핑 할 때마다 부모 컴포넌트에 변경사항이 전달되는 것을 방지)
  const [editText, setEditText] = useState(todo.text)  
   // editText는 수정 모드에서 입력되는 텍스트를 관리하는 state입니다. 
   // 초기값은 todo.text로 설정하여, 수정 모드로 들어갔을 때 기존 텍스트가 input에 표시되도록 합니다.

  const handleSave = () => {
    if (editText.trim() === '') {
      alert('내용을 기입해주세요.')
      return
    }
    onSaveEdit(todo.id, editText.trim())
  }

  return (
    <li className="flex items-center justify-between border p-2 rounded">
      <div className="flex items-center gap-2 flex-1">
        {todo.isEditing ? (
          // 수정 모드: input
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            className="flex-1 border rounded px-2 py-1"
            autoFocus
          />
        ) : (
          // 보기 모드: 배지 + 텍스트
          <>
            <CategoryBadge category={todo.category} />
            <span
              className={
                todo.isCompleted ? 'line-through text-gray-400' : ''
              }
            >
              {todo.text}
            </span>
          </>
        )}
      </div>

      <div className="flex gap-1">
        <button
          onClick={() => onToggleComplete(todo.id)}
          className="text-sm px-2 py-1 bg-green-100 text-green-700 rounded"
        >
          {todo.isCompleted ? '취소' : '완료'}
        </button>
        <button
          onClick={() =>
            todo.isEditing ? handleSave() : onToggleEdit(todo.id)
          }
          className="text-sm px-2 py-1 bg-blue-100 text-blue-700 rounded"
        >
          {todo.isEditing ? '저장' : '수정'}
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="text-sm px-2 py-1 bg-red-100 text-red-700 rounded"
        >
          삭제
        </button>
      </div>
    </li>
  )
}
