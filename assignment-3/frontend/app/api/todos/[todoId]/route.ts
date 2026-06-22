import { NextRequest, NextResponse } from "next/server";
import { AxiosError } from "axios";
import { backendApi } from "@/lib/api";
import type { Todo, TodoUpdateInput } from "@/types/todo";

function toErrorResponse(error: unknown) {
  if (error instanceof AxiosError) {
    return NextResponse.json(
      error.response?.data ?? { message: "Backend request failed" },
      { status: error.response?.status ?? 500 },
    );
  }

  return NextResponse.json({ message: "Unexpected server error" }, { status: 500 });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ todoId: string }> },
) {
  try {
    const { todoId } = await params;
    const response = await backendApi.get<Todo>(`/todos/${todoId}`);
    return NextResponse.json(response.data);
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ todoId: string }> },
) {
  try {
    const { todoId } = await params;
    const body = (await request.json()) as TodoUpdateInput;
    const response = await backendApi.put<Todo>(`/todos/${todoId}`, body);
    return NextResponse.json(response.data);
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ todoId: string }> },
) {
  try {
    const { todoId } = await params;
    await backendApi.delete(`/todos/${todoId}`);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
