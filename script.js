function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value === "") return;

  let li = document.createElement("li");
  li.innerHTML = `
    ${input.value}
    <button onclick="this.parentElement.remove()">حذف</button>
  `;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}