document.addEventListener("DOMContentLoaded", function () {
  const taskInput = document.querySelector(".input_1");
  const timeInput = document.querySelector(".input_2");
  const addBtn = document.querySelector("button");
  const list = document.getElementById("add-list");
  addBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();
    const timeText = timeInput.value;

    if (taskText === "") {
      alert("Please enter a task!");
      return;
    }
    const li = document.createElement("li"); 
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    const span = document.createElement("span");
    span.innerText = taskText + (timeText ? " (" + timeText + ")" : "");
    checkbox.addEventListener("change", function () {
      if (checkbox.checked) {
        span.style.textDecoration = "line-through";
      } else {
        span.style.textDecoration = "none";
      }
    });   
    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.style.marginLeft = "10px";

    delBtn.addEventListener("click", function () {
      li.remove();
    });    
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);  
    taskInput.value = "";
    timeInput.value = "";
  });
});