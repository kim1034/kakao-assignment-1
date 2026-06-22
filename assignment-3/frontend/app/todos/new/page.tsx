"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { browserApi } from "@/lib/api";
import { getTodayString } from "@/lib/date";
import type { Category, Todo } from "@/types/todo";

export default function NewTodoPage() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [date, setDate] = useState(getTodayString());
  const [category, setCategory] = useState<Category>("personal");
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedText = text.trim();
    if (!trimmedText) {
      alert("할 일 내용을 입력해주세요.");
      return;
    }

    setIsSaving(true);

    try {
      await browserApi.post<Todo>("/todos", {
        text: trimmedText,
        date,
        category,
      });
      router.push("/todos");
    } catch (error) {
      console.error(error);
      alert("Todo 생성에 실패했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-2xl space-y-5 px-4 py-8">
      <header className="space-y-2">
        <Link href="/todos" className="text-sm font-medium text-zinc-500 hover:text-zinc-900">
          목록으로
        </Link>
        <h1 className="text-3xl font-bold text-zinc-950">새 Todo 생성</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-sm text-zinc-700">
            <span>할 일</span>
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="할 일을 입력하세요"
              className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none focus:border-yellow-500"
            />
          </label>

          <label className="space-y-1 text-sm text-zinc-700">
            <span>날짜</span>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none focus:border-yellow-500"
            />
          </label>
        </div>

        <label className="space-y-1 text-sm text-zinc-700">
          <span>카테고리</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as Category)}
            className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none focus:border-yellow-500"
          >
            <option value="personal">개인</option>
            <option value="study">공부</option>
            <option value="etc">기타</option>
          </select>
        </label>

        <div className="flex justify-end gap-2">
          <Link
            href="/todos"
            className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            취소
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-md bg-yellow-500 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-600 disabled:opacity-60"
          >
            {isSaving ? "저장 중" : "추가"}
          </button>
        </div>
      </form>
    </main>
  );
}
