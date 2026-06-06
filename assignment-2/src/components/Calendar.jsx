// src/components/Calendar.jsx
import { useState } from "react";
import { formatDate, getDaysInMonth, getFirstDayOfWeek } from "../utils/date";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export default function Calendar({ todos, selectedDate, onSelectDate }) {
  // 현재 보고 있는 연/월 (월 이동용 로컬 state)
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth()); // 0-based

  // 이번 달 계산
  const daysInMonth = getDaysInMonth(viewYear, viewMonth); // 며칠까지 있나
  const firstDay = getFirstDayOfWeek(viewYear, viewMonth); // 1일의 요일

  // 할 일이 있는 날짜 집합 (점 표시용) — 파생 상태
  const datesWithTodos = new Set(todos.map((t) => t.date));

  // 이전/다음 달 이동
  const goPrev = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };
  const goNext = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  // 달력 칸 배열 만들기: 앞쪽 빈칸 + 1~말일
  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(null); // 1일 앞의 빈 칸
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  return (
    <div className="border rounded p-3">
      {/* 헤더: 이전 / 연월 / 다음 */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={goPrev}
          className="px-2 py-1 hover:bg-gray-100 rounded"
        >
          ◀
        </button>
        <span className="font-bold">
          {viewYear}년 {viewMonth + 1}월
        </span>
        <button
          onClick={goNext}
          className="px-2 py-1 hover:bg-gray-100 rounded"
        >
          ▶
        </button>
      </div>

      {/* 요일 헤더 */}
      <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-1">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1">
            {w}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          // 빈 칸
          if (day === null) {
            return <div key={`empty-${idx}`} />;
          }

          // 이 칸의 날짜 문자열
          const dateStr = formatDate(viewYear, viewMonth, day);
          const isSelected = dateStr === selectedDate;
          const hasTodo = datesWithTodos.has(dateStr);

          return (
            <button
              key={dateStr}
              onClick={() => onSelectDate(dateStr)}
              className={`relative h-10 rounded text-sm transition
                ${
                  isSelected
                    ? "bg-yellow-500 text-white" // 선택된 날
                    : "hover:bg-yellow-100" // 평소
                }`}
            >
              {day}
              {/* 할 일 있는 날: 점 표시 */}
              {hasTodo && (
                <span
                  className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full
                    ${isSelected ? "bg-white" : "bg-yellow-500"}`}
                />
              )}
              {/* 선택된 날: 강조 표시 (예: 노란 배경) */}
              {isSelected && (
                <span className="absolute inset-0 border-2 border-yellow-500 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
