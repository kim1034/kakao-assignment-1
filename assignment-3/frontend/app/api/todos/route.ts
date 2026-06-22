import { NextRequest, NextResponse } from "next/server";
import { AxiosError } from "axios";
import { backendApi } from "@/lib/api";
import type { Todo, TodoCreateInput } from "@/types/todo";

function toErrorResponse(error: unknown) {
  if (error instanceof AxiosError) {
    return NextResponse.json(
      error.response?.data ?? { message: "Backend request failed" },
      { status: error.response?.status ?? 500 },
    );
  }

  return NextResponse.json({ message: "Unexpected server error" }, { status: 500 });
}

export async function GET() {
  try {
    const response = await backendApi.get<Todo[]>("/todos");
    return NextResponse.json(response.data);
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as TodoCreateInput;
    const response = await backendApi.post<Todo>("/todos", body);
    return NextResponse.json(response.data, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
