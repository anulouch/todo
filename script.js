var todos = [];

fetch("https://jsonplaceholder.typicode.com/todos")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    todos = data;
    showTodos(todos);
  });

function showTodos(list) {
  var tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  for (var i = 0; i < list.length; i++) {
    var todo = list[i];

    var row = document.createElement("tr");

    if (todo.completed == true) {
      row.className = "completed";
    } else {
      row.className = "uncompleted";
    }

    row.innerHTML =
      "<td>" + todo.id + "</td>" +
      "<td>" + todo.title + "</td>" +
      "<td>" + (todo.completed ? "Completed" : "Pending") + "</td>" +
      "<td><button onclick='changeStatus(" + todo.id + ")'>Change</button></td>";

    tableBody.appendChild(row);
  }
}

function changeStatus(id) {
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id == id) {
      if (todos[i].completed == true) {
        todos[i].completed = false;
      } else {
        todos[i].completed = true;
      }
    }
  }
  showTodos(todos);
}

function showCompleted() {
  var result = [];

  for (var i = 0; i < todos.length; i++) {
    if (todos[i].completed == true) {
      result.push(todos[i]);
    }
  }

  showTodos(result);
}

function showUncompleted() {
  var result = [];

  for (var i = 0; i < todos.length; i++) {
    if (todos[i].completed == false) {
      result.push(todos[i]);
    }
  }

  showTodos(result);
}

function showAll() {
  showTodos(todos);
}
