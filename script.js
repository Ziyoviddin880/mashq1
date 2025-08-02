// let button = document.getElementById("btn");
// let input = document.getElementById("text");

// let lists = document.getElementById("lists");

// let todos = [];

// button.addEventListener("click", function () {
//   todos.push(input.value);

//   renderTodos();
//   console.log(todos);
// });

// function editTodo() {}

// function deleteTodo() {}

// function getTodos(todo, index) {
//   let li = document.createElement("li");

//   let edit = document.createElement("button");
//   let deleteBtn = document.createElement("button");

//   let span = document.createElement("span");

//   span.textContent = todo;
//   edit.textContent = "Edit";
//   deleteBtn.textContent = "Delete";

//   li.appendChild(span);
//   li.appendChild(edit);
//   li.appendChild(deleteBtn);

//   deleteBtn.addEventListener("click", function () {
//     todos.splice(index, 1);
//     renderTodos();
//     console.log(todos);
//   });

//   edit.addEventListener("click", function () {
//     let editList = prompt("Edit List", span.textContent);

//     span.textContent = editList;

//     renderTodos();
//   });

//   lists.appendChild(li);
// }

// function renderTodos() {
//   lists.innerHTML = "";
//   todos.forEach((todo, index) => {
//     getTodos(todo, index);
//   });
// }

// let button = document.getElementById("btn");
// let input = document.getElementById("text");
// let lists = document.getElementById("lists");

// // LocalStorage'dan boshlang'ich ro'yxatni olish
// let todos = JSON.parse(localStorage.getItem("todos")) || [];

// // Vazifani HTML ga chizish funksiyasi
// function renderTodoItem(text, index) {
//   let li = document.createElement("li");

//   let span = document.createElement("span");
//   let edit = document.createElement("button");
//   let deleteBtn = document.createElement("button");

//   span.textContent = text;
//   edit.textContent = "Edit";
//   deleteBtn.textContent = "Delete";

//   li.appendChild(span);
//   li.appendChild(edit);
//   li.appendChild(deleteBtn);

//   //  O'chirish
//   deleteBtn.addEventListener("click", function () {
//     todos.splice(index, 1); // arraydan o'chirish
//     updateLocalStorage();
//     renderTodos(); // qaytadan chizish
//   });

//   //  Tahrirlash
//   edit.addEventListener("click", function () {
//     let newText = prompt("Edit List", span.textContent);
//     if (newText !== null && newText.trim() !== "") {
//       todos[index] = newText.trim(); // arraydagi qiymatni yangilash
//       updateLocalStorage();
//       renderTodos(); // qaytadan chizish
//     }
//   });

//   lists.appendChild(li);
// }

// // LocalStorageni yangilash
// function updateLocalStorage() {
//   localStorage.setItem("todos", JSON.stringify(todos));
// }

// // Todolarni hammasini chizish
// function renderTodos() {
//   lists.innerHTML = "";
//   todos.forEach((todo, index) => {
//     renderTodoItem(todo, index);
//   });
// }

// //  Yangi todo qo'shish
// button.addEventListener("click", function () {
//   let text = input.value.trim();
//   if (text !== "") {
//     todos.push(text);
//     updateLocalStorage();
//     renderTodos();
//     input.value = "";
//   }
// });

// // Dastlabki yuklashda render qilish
// renderTodos();
