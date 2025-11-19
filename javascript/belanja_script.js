let shoppingList = [];

function renderList() {
	const ul = document.getElementById("itemsBelanja");
	ul.innerHTML = "";

	for (let i = 0; i < shoppingList.length; i++) {
		const li = document.createElement("li");
		li.textContent = shoppingList[i];
		ul.appendChild(li);
	}

	document.getElementById("jumlahItem").textContent =
		"Jumlah item: " + shoppingList.length;
}

function tambahItem() {
	const input = document.getElementById("newItem");
	const newItem = input.value.trim();

	if (newItem !== "") {
		shoppingList.push(newItem);
		input.value = "";
		renderList();
	}
}

function hapusItemTerakhir() {
	if (shoppingList.length > 0) {
		shoppingList.pop();
		renderList();
	}
}
renderList();
