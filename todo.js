const input = document.getElementById("task");
const list = document.getElementById("list");

function addTask() {
  const text = input.value.trim();
  if (text === "") {
    alert("Please write a task first.");
    return;
  }

  const li = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => {
    li.classList.toggle("done");
  });

  li.append(checkbox, " " + text);
  list.append(li);

  input.value = "";
  document.getElementById("count").textContent = "Tasks: " + list.children.length;
}

document.getElementById("add").addEventListener("click", addTask);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});
