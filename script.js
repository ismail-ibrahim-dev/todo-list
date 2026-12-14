const itemInput = document.getElementById("itemInput");
const addButton = document.getElementById("addButton");
const filterInput = document.getElementById("filterInput");
const counter = document.getElementById("counter");
const list = document.getElementById("list");

let items = [];

function showItems() {
  list.innerHTML = "";
  for (let i = 0; i < items.length; i++) {
      const word = filterInput.value.toLowerCase();
    if (!items[i].toLowerCase().includes(word)) continue;

    const li = document.createElement("li");  
    li.textContent = items[i];

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      items.splice(i, 1);
      showItems();
      
    });

    li.appendChild(deleteButton);
    list.appendChild(li);
  }

   counter.textContent = "Items: " + items.length;

  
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
  if (event.key === "Enter") addItem();
});

filterInput.addEventListener("input", showItems);