import Link from "next/link";
import { notFound } from "next/navigation";
import { getTodo } from "@/app/actions";
import TodoForm from "@/components/TodoForm";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ todoId: string }>;
};

export default async function EditTodoPage({ params }: Props) {
  const { todoId } = await params;
  const todo = await getTodo(Number(todoId));

  if (!todo) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-2xl space-y-5 px-4 py-8">
      <header className="space-y-2">
        <Link href="/todos" className="text-sm font-medium text-zinc-500 hover:text-zinc-900">
          목록으로
        </Link>
        <h1 className="text-3xl font-bold text-zinc-950">Todo 수정</h1>
      </header>
      <TodoForm mode="edit" todo={todo} />
    </main>
  );
}
