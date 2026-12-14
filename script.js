const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const filterInput = document.getElementById("filterInput");
const counter = document.getElementById("counter");
const list = document.getElementById("list");

let items = [];

function addItem() {
  const name = itemInput.value.trim();
  if (name === "") return;
  items.push(name);
  itemInput.value = "";
  console.log(items);
}

addButton.addEventListener("click",addItem);