export default function TodosLoading() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-4 px-4 py-8">
      <div className="h-10 w-48 animate-pulse rounded-md bg-zinc-200" />
      <div className="h-80 animate-pulse rounded-md bg-zinc-100" />
      <div className="h-16 animate-pulse rounded-md bg-zinc-100" />
      <div className="space-y-2">
        <div className="h-14 animate-pulse rounded-md bg-zinc-100" />
        <div className="h-14 animate-pulse rounded-md bg-zinc-100" />
      </div>
    </main>
  );
}
