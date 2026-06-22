"use client";

import axios from "axios";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Category = "personal" | "study" | "etc";

type Todo = {
  id: number;
  text: string;
  date: string;
  category: Category;
  is_completed: boolean;
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

const FILTERS = [
  { key: "all", label: "전체" },
  { key: "active", label: "진행중" },
  { key: "completed", label: "완료" },
] as const;

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

const CATEGORY_LABELS: Record<Category, string> = {
  personal: "개인",
  study: "공부",
  etc: "기타",
};

const CATEGORY_COLORS: Record<Category, string> = {
  personal: "bg-blue-100 text-blue-700",
  study: "bg-emerald-100 text-emerald-700",
  etc: "bg-zinc-100 text-zinc-700",
};

function formatDate(year: number, month: number, day: number) {
  const mm = String(month + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function getTodayString() {
  const today = new Date();
  return formatDate(today.getFullYear(), today.getMonth(), today.getDate());
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function TodosPage() {
  const today = new Date();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [text, setText] = useState("");
  const [category, setCategory] = useState<Category>("personal");

  const loadTodos = async () => {
    const response = await api.get<Todo[]>("/todos");
    setTodos(response.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const filteredTodos = useMemo(
    () =>
      todos
        .filter((todo) => todo.date === selectedDate)
        .filter((todo) => {
          if (filter === "active") return !todo.is_completed;
          if (filter === "completed") return todo.is_completed;
          return true;
        }),
    [filter, selectedDate, todos],
  );

  const activeCount = todos.filter((todo) => todo.date === selectedDate && !todo.is_completed).length;
  const datesWithTodos = new Set(todos.map((todo) => todo.date));
  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfWeek(viewYear, viewMonth);
  const cells = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const goPrev = () => {
    if (viewMonth === 0) {
      setViewYear((year) => year - 1);
      setViewMonth(11);
      return;
    }
    setViewMonth((month) => month - 1);
  };

  const goNext = () => {
    if (viewMonth === 11) {
      setViewYear((year) => year + 1);
      setViewMonth(0);
      return;
    }
    setViewMonth((month) => month + 1);
  };

  const handleAdd = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) {
      alert("할 일 내용을 작성해주세요!");
      return;
    }

    const response = await api.post<Todo>("/todos", {
      text: trimmedText,
      date: selectedDate,
      category,
    });
    setTodos((prevTodos) => [...prevTodos, response.data]);
    setText("");
  };

  const toggleComplete = async (todo: Todo) => {
    const response = await api.put<Todo>(`/todos/${todo.id}`, {
      is_completed: !todo.is_completed,
    });
    setTodos((prevTodos) =>
      prevTodos.map((currentTodo) => (currentTodo.id === todo.id ? response.data : currentTodo)),
    );
  };

  const deleteTodo = async (todoId: number) => {
    await api.delete(`/todos/${todoId}`);
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== todoId));
  };

  return (
    <main className="mx-auto w-full max-w-3xl space-y-5 px-4 py-8">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-yellow-600">Assignment 3</p>
          <h1 className="text-3xl font-bold text-zinc-950">Todo Calendar</h1>
        </div>
        <Link
          href="/todos/new"
          className="inline-flex h-10 items-center justify-center rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white hover:bg-zinc-800"
        >
          새 Todo
        </Link>
      </header>

      <section className="border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <button type="button" onClick={goPrev} className="grid size-9 place-items-center rounded-md hover:bg-zinc-100">
            &lt;
          </button>
          <span className="font-semibold text-zinc-900">
            {viewYear}년 {viewMonth + 1}월
          </span>
          <button type="button" onClick={goNext} className="grid size-9 place-items-center rounded-md hover:bg-zinc-100">
            &gt;
          </button>
        </div>

        <div className="mb-1 grid grid-cols-7 text-center text-xs text-zinc-500">
          {WEEKDAYS.map((weekday) => (
            <div key={weekday} className="py-1">
              {weekday}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, index) => {
            if (day === null) return <div key={`empty-${index}`} className="h-10" />;

            const date = formatDate(viewYear, viewMonth, day);
            const isSelected = date === selectedDate;
            const hasTodo = datesWithTodos.has(date);

            return (
              <button
                key={date}
                type="button"
                onClick={() => setSelectedDate(date)}
                className={`relative h-10 rounded-md text-sm transition ${
                  isSelected ? "bg-yellow-500 font-semibold text-white" : "text-zinc-700 hover:bg-yellow-100"
                }`}
              >
                {day}
                {hasTodo ? (
                  <span
                    className={`absolute bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full ${
                      isSelected ? "bg-white" : "bg-yellow-500"
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </section>

      <p className="text-center text-sm font-medium text-zinc-600">{selectedDate}</p>

      <form onSubmit={handleAdd} className="grid gap-2 border border-zinc-200 bg-white p-3 shadow-sm sm:grid-cols-[1fr_auto_auto]">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="할 일을 입력하세요"
          className="rounded-md border border-zinc-300 px-3 py-2 outline-none focus:border-yellow-500"
        />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value as Category)}
          className="rounded-md border border-zinc-300 px-3 py-2 outline-none focus:border-yellow-500"
        >
          <option value="personal">개인</option>
          <option value="study">공부</option>
          <option value="etc">기타</option>
        </select>
        <button type="submit" className="rounded-md bg-yellow-500 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-600">
          추가
        </button>
      </form>

      <div className="flex justify-center gap-2">
        {FILTERS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-full px-4 py-1 text-sm font-medium transition ${
              filter === tab.key ? "bg-yellow-500 text-white" : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-zinc-500">남은 할 일: {activeCount}개</p>

      <section className="space-y-2">
        {filteredTodos.length === 0 ? (
          <div className="border border-dashed border-zinc-300 bg-white py-10 text-center text-sm text-zinc-400">
            할 일이 없습니다. 추가해보세요!
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <article
              key={todo.id}
              className="flex flex-col gap-3 border border-zinc-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_COLORS[todo.category]}`}>
                  {CATEGORY_LABELS[todo.category]}
                </span>
                <span className={todo.is_completed ? "truncate text-zinc-400 line-through" : "truncate text-zinc-900"}>
                  {todo.text}
                </span>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => toggleComplete(todo)}
                  className="rounded-md bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-200"
                >
                  {todo.is_completed ? "취소" : "완료"}
                </button>
                <Link
                  href={`/todos/${todo.id}`}
                  className="rounded-md bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-200"
                >
                  수정
                </Link>
                <button
                  type="button"
                  onClick={() => deleteTodo(todo.id)}
                  className="rounded-md bg-red-100 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-200"
                >
                  삭제
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
