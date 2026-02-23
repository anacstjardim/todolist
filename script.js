// my todo list - week 4
var tasks = [];
var list = document.getElementById("list");
var taskInput = document.getElementById("task");
var messageDiv = document.getElementById("message");

function addTask() {
  var text = taskInput.value;
  text = text.trim();
  
  messageDiv.hidden = true;
  
  if (text === "") {
    messageDiv.textContent = "You have to type something";
    messageDiv.className = "msg err";
    messageDiv.hidden = false;
    return;
  }
  
  // check if duplicate
  var isDuplicate = false;
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].toLowerCase() === text.toLowerCase()) {
      isDuplicate = true;
      break;
    }
  }
  if (isDuplicate) {
    messageDiv.textContent = "That task is already in the list";
    messageDiv.className = "msg err";
    messageDiv.hidden = false;
    return;
  }
  
  tasks.push(text);
  taskInput.value = "";
  showList();
}

function removeTask(index) {
  tasks.splice(index, 1);
  showList();
  messageDiv.hidden = true;
}

function showList() {
  var html = "";
  for (var i = 0; i < tasks.length; i++) {
    html = html + "<li>";
    html = html + "<span class='task-text'>" + tasks[i] + "</span>";
    html = html + " <button onclick='removeTask(" + i + ")'>x</button>";
    html = html + " <button onclick='editTask(" + i + ")'>edit</button>";
    html = html + "</li>";
  }
  list.innerHTML = html;
}

function editTask(index) {
  var listItems = list.getElementsByTagName("li");
  var li = listItems[index];
  var span = li.getElementsByClassName("task-text")[0];
  var oldText = tasks[index];
  
  // hide the text and buttons, show input
  span.style.display = "none";
  var allButtons = li.getElementsByTagName("button");
  for (var b = 0; b < allButtons.length; b++) {
    allButtons[b].style.display = "none";
  }
  
  var input = document.createElement("input");
  input.type = "text";
  input.value = oldText;
  input.setAttribute("class", "edit-input");
  li.appendChild(input);
  
  var saveBtn = document.createElement("button");
  saveBtn.innerHTML = "Save";
  li.appendChild(saveBtn);
  
  var cancelBtn = document.createElement("button");
  cancelBtn.innerHTML = "Cancel";
  li.appendChild(cancelBtn);
  
  input.focus();
  
  saveBtn.onclick = function() {
    var newText = input.value.trim();
    if (newText === "") {
      messageDiv.textContent = "Cant save empty task";
      messageDiv.className = "msg err";
      messageDiv.hidden = false;
      return;
    }
    var duplicate = false;
    for (var j = 0; j < tasks.length; j++) {
      if (j !== index && tasks[j].toLowerCase() === newText.toLowerCase()) {
        duplicate = true;
        break;
      }
    }
    if (duplicate) {
      messageDiv.textContent = "That task is already in the list";
      messageDiv.className = "msg err";
      messageDiv.hidden = false;
      return;
    }
    tasks[index] = newText;
    span.innerHTML = newText;
    span.style.display = "";
    for (var b = 0; b < allButtons.length; b++) {
      allButtons[b].style.display = "";
    }
    input.remove();
    saveBtn.remove();
    cancelBtn.remove();
    showList();
    messageDiv.hidden = true;
  };
  
  cancelBtn.onclick = function() {
    span.style.display = "";
    for (var b = 0; b < allButtons.length; b++) {
      allButtons[b].style.display = "";
    }
    input.remove();
    saveBtn.remove();
    cancelBtn.remove();
    messageDiv.hidden = true;
  };
}

// when you press enter in the input it adds the task
taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

showList();
