const commentInput = document.getElementById("commentInput");
const submitComment = document.getElementById("submitComment");
const commentList = document.getElementById("commentList");
const errorComment = document.getElementById("errorComment");

submitComment.addEventListener("click", function () {
	const commentText = commentInput.value.trim();

	errorComment.textContent = "";
	if (commentText.length < 5) {
		errorComment.textContent = "Komentar harus lebih dari 5 karakter!";
		return;
	}

	const commentItem = document.createElement("div");
	commentItem.className = "comment-item";
	commentItem.style.border = "1px solid #ccc";
	commentItem.style.padding = "8px";
	commentItem.style.marginTop = "10px";

	const p = document.createElement("p");
	p.textContent = commentText;
	const deleteBtn = document.createElement("button");
	deleteBtn.textContent = "Hapus";
	deleteBtn.style.marginLeft = "10px";

	deleteBtn.addEventListener("click", function () {
		commentList.removeChild(commentItem);
	});
	commentItem.appendChild(p);
	commentItem.appendChild(deleteBtn);
	commentList.appendChild(commentItem);
	commentInput.value = "";
});
