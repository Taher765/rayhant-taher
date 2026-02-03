const task = document.getElementById("task");
const addTask = document.getElementById("addTask");
const contentDiv = document.querySelector(".content");
const btnDeledeAll = document.getElementById("deledeAll");
let mode = "add";
let tasks = [];
let generalIndex = null;
// dISPLAY BTN DELETED aLL
displayBtnDeleteAll();
addEventListener("load", () => {
  if (localStorage.getItem("task") != null) {
    tasks = JSON.parse(localStorage.getItem("task"));

    displayItems();
    displayBtnDeleteAll();
  }
});
function displayBtnDeleteAll() {
  if (tasks.length < 1) {
    btnDeledeAll.classList.add("display");
  } else {
    btnDeledeAll.classList.remove("display");
  }
}

// GET CLOCK  || Time
function getTime12Hour() {
  const now = new Date();

  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");

  const ampm = hours >= 12 ? "م" : "ص";

  hours = hours % 12;
  hours = hours ? hours : 12; // الساعة 0 تصبح 12

  return ` ${hours}:${minutes} ${ampm} `;
}

function getDate() {
  const now = new Date();
  const day = now.getDate().toString().padStart(2, "0");
  const month = (now.getMonth() + 1).toString().padStart(2, "0");
  const year = now.getFullYear();
  const lastDate = `${day} / ${month} / ${year}`;

  return lastDate;
}

addTask.addEventListener("click", addTaskFunction);

function addTaskFunction(e) {
  e.preventDefault();

  const taskItem = {
    taskName: task.value,
    time: `${getTime12Hour()}`,
    date: getDate(),
    completed: false,
  };
  if (mode == "add") {
    if (task.value != "") {
      tasks.push(taskItem);
      localStorage.setItem("task", JSON.stringify(tasks));
      displayItems();
      displayBtnDeleteAll();
      addTask.innerHTML = "اضف";
      task.classList.remove("is-invalid");
      document.querySelector(".alert").classList.add("d-none");
    } else {
      task.classList.add("is-invalid");
      document.querySelector(".alert").classList.remove("d-none");
    }
  } else {
    tasks[generalIndex].taskName = task.value;
    displayItems();
    addTask.innerHTML = "اضف";
    mode = "add";
    localStorage.setItem("task", JSON.stringify(tasks));
  }
  task.value = "";
}

function displayItems() {
  let content = "";
  tasks.forEach((item, index) => {
    content += ` <div
        class="item border my-3 p-2 rounded w-100 d-flex align-items-center justify-content-between"
      >
        <div class="d-flex align-items-center gap-3">
          <small class="index">${index + 1}</small>
          <p class="m-0 ${item.completed == true ? "completed" : ""}">${item.taskName}</p>
          <div class="date">
            <span>${item.date}</span>
            <span>||</span>
            <span>${item.time}</span>
          </div>
        </div>
        <div class="control">
          <button onclick="updateTask(${index})" class="btn btn-success">تعديل</button>
          <button onclick="deleteItem(${index})" class="btn btn-danger">حذف</button>
          <button onclick="completeTask(${index})" class="btn btn-warning">اكتملت</button>
        </div>
      </div>`;
  });
  contentDiv.innerHTML = content;
}

// Task Completed

function completeTask(index) {
  if (confirm("هل انت متأكد من تعديل حاله المهمه")) {
    if (tasks[index].completed == false) {
      tasks[index].completed = true;
    } else {
      tasks[index].completed = false;
    }
  }
  displayItems();
  localStorage.setItem("task", JSON.stringify(tasks));
}

// Update Task
function updateTask(index) {
  task.value = tasks[index].taskName;
  mode = "edit";
  generalIndex = index;
  addTask.innerHTML = "تعديل";
}

// Delete Item Functi on
function deleteItem(index) {
  if (confirm(`هل انت متأكد من حذف مهمه `)) {
    tasks.splice(index, 1);
    localStorage.setItem("task", JSON.stringify(tasks));
    displayItems();
    displayBtnDeleteAll();
  }
}

// Delete All Funtion
btnDeledeAll.addEventListener("click", deleteAll);
function deleteAll() {
  if (confirm("هل انت متأكد من حذف جميع المهام ؟")) {
    tasks = [];
    localStorage.clear();
    displayItems();
    displayBtnDeleteAll();
  }
}
