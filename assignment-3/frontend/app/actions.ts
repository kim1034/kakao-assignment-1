"use server";

import axios from "axios";
import { revalidatePath } from "next/cache";

export type Category = "personal" | "study" | "etc";

export type Todo = {
  id: number;
  text: string;
  date: string;
  category: Category;
  is_completed: boolean;
};

export type TodoCreateInput = {
  text: string;
  date: string;
  category: Category;
  is_completed?: boolean;
};

export type TodoUpdateInput = Partial<TodoCreateInput>;

const backendApi = axios.create({
  baseURL: process.env.BACKEND_URL,
});

export async function getTodos() {
  const response = await backendApi.get<Todo[]>("/todos");
  return response.data;
}

export async function getTodo(todoId: number) {
  const todos = await getTodos();
  return todos.find((todo) => todo.id === todoId) ?? null;
}

export async function createTodo(input: TodoCreateInput) {
  const response = await backendApi.post<Todo>("/todos", input);
  revalidatePath("/todos");
  return response.data;
}

export async function updateTodo(todoId: number, input: TodoUpdateInput) {
  const response = await backendApi.put<Todo>(`/todos/${todoId}`, input);
  revalidatePath("/todos");
  revalidatePath(`/todos/${todoId}`);
  return response.data;
}

export async function deleteTodo(todoId: number) {
  await backendApi.delete(`/todos/${todoId}`);
  revalidatePath("/todos");
}
