import Link from "next/link";

export default function TodoNotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold text-zinc-950">Todo를 찾을 수 없습니다</h1>
      <Link
        href="/todos"
        className="rounded-md bg-yellow-500 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-600"
      >
        목록으로 돌아가기
      </Link>
    </main>
  );
}
