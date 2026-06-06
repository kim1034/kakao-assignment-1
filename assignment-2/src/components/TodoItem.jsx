// 개별 할 일 항목
export default function TodoItem({ todo }) {
  return (
    <li className="border p-2 rounded">
      [TodoItem] {todo?.text ?? '할 일'}
    </li>
  )
}
