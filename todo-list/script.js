const todoList = document.querySelector("#todoList");
const input = document.querySelector("input");

/* ADD TODO */
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && input.value.trim().length > 0) {
    addTodo(input.value.trim());
    input.value = "";
  }
});

function addTodo(task) {
  const todo = document.createElement("div");

  todo.className =
    "todo-item flex bg-white px-4 py-2 rounded-xl shadow text-gray-700 cursor-pointer hover:bg-pink-100 transition h-10 w-2xl mb-2 items-center";

  todo.textContent = task;

  let clickCount = 0;
  let clickTimer = null;

  todo.addEventListener("click", () => {
    clickCount++;

    if (clickCount === 1) {
      clickTimer = setTimeout(() => {
        // SINGLE CLICK → DELETE
        todo.remove();
        clickCount = 0;
      }, 250);
    }

    if (clickCount === 2) {
      // DOUBLE CLICK → EDIT
      clearTimeout(clickTimer);
      clickCount = 0;
      editTodo(todo);
    }
  });

  todoList.appendChild(todo);
}

/* EDIT FUNCTION */
function editTodo(todo) {
  const oldText = todo.textContent;

  const inputEdit = document.createElement("input");
  inputEdit.type = "text";
  inputEdit.value = oldText;
  inputEdit.className =
    "bg-white px-2 py-1 rounded-xl shadow text-gray-700 w-full h-8 outline-none";

  todo.innerHTML = "";
  todo.appendChild(inputEdit);
  inputEdit.focus();

  inputEdit.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && inputEdit.value.trim().length > 0) {
      todo.textContent = inputEdit.value.trim();
    }
    if (e.key === "Escape") {
      todo.textContent = oldText;
    }
  });

  inputEdit.addEventListener("blur", () => {
    todo.textContent = inputEdit.value.trim() || oldText;
  });
}
