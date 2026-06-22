// todo.js — 할 일 데이터만 다루는 모듈 (화면은 건드리지 않습니다)

let todos = [];
let nextId = 1;

export function addTodo(text) {
  const trimmed = text.trim();
  if (trimmed === "") return null;

  const todo = { id: nextId, text: trimmed, done: false };
  nextId += 1;
  todos = [...todos, todo]; // 원본을 바꾸지 않고 새 배열을 만듭니다
  return todo;
}

export function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
}

export function removeTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
}

export function getTodos() {
  return [...todos]; // 바깥에는 복사본만 돌려줍니다
}

export function getRemainingCount() {
  return todos.filter((todo) => !todo.done).length;
}
