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
