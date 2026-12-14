const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const filterInput = document.getElementById("filterInput");
const counter = document.getElementById("counter");
const list = document.getElementById("list");

let items = [];

function showItems() {
  list.innerHTML = "";
  for (const item of items) {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  }
}

function addItem() {
  const name = itemInput.value.trim();
  if (name === "") return;
  items.push(name);
  itemInput.value = "";
   showItems();
}

addButton.addEventListener("click",addItem);

itemInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") Delete();
});