// ui.js — 할 일 화면만 그리는 모듈 (무엇을 할지는 모릅니다)

import { remainingText } from "../format.js";

export function setupUI(rootElement, { onAdd, onToggle, onRemove }) {
  rootElement.innerHTML = `
    <h1>모듈로 나눈 To-Do</h1>
    <p>데이터(todo.js)와 화면(ui.js)을 따로 둔 예제입니다.</p>
    <div>
      <input id="todo-input" type="text" placeholder="할 일을 입력하세요" />
      <button id="add-btn">추가</button>
    </div>
    <p id="remaining"></p>
    <ul id="todo-list"></ul>
  `;

  const input = rootElement.querySelector("#todo-input");
  const addBtn = rootElement.querySelector("#add-btn");

  function handleAdd() {
    onAdd(input.value);
    input.value = "";
    input.focus();
  }
  addBtn.addEventListener("click", handleAdd);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAdd();
  });

  function render(todos, remaining) {
    const list = rootElement.querySelector("#todo-list");
    rootElement.querySelector("#remaining").textContent = remainingText(remaining);

    list.innerHTML = "";
    todos.forEach((todo) => {
      const li = document.createElement("li");

      const textSpan = document.createElement("span");
      textSpan.textContent = todo.text;
      textSpan.style.textDecoration = todo.done ? "line-through" : "none";
      textSpan.style.cursor = "pointer";
      textSpan.addEventListener("click", () => onToggle(todo.id));

      const delBtn = document.createElement("button");
      delBtn.textContent = "삭제";
      delBtn.style.marginLeft = "8px";
      delBtn.addEventListener("click", () => onRemove(todo.id));

      li.append(textSpan, delBtn);
      list.appendChild(li);
    });
  }

  return { render };
}
