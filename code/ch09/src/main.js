// main.js — 시작점. 다른 파일에서 가져온 함수를 모아 화면을 만듭니다

import { withHonorific } from "./format.js";
import {
  addTodo,
  toggleTodo,
  removeTodo,
  getTodos,
  getRemainingCount,
} from "./todo/todo.js";
import { setupUI } from "./todo/ui.js";

const app = document.querySelector("#app");

// format.js에서 가져온 함수로 인사말을 만듭니다
const hello = document.createElement("p");
hello.textContent = `${withHonorific("수진")} 환영합니다`;
app.appendChild(hello);

// To-Do 화면을 그릴 자리를 따로 둡니다
const todoSection = document.createElement("section");
app.appendChild(todoSection);

const { render } = setupUI(todoSection, {
  onAdd(text) {
    addTodo(text);
    refresh();
  },
  onToggle(id) {
    toggleTodo(id);
    refresh();
  },
  onRemove(id) {
    removeTodo(id);
    refresh();
  },
});

function refresh() {
  render(getTodos(), getRemainingCount());
}

refresh();
