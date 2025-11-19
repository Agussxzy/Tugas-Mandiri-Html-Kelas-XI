function tambah() {
	let num1 = Number(document.getElementById("angka1").value);
	let num2 = Number(document.getElementById("angka2").value);
	let hasil = num1 + num2;
	document.getElementById("hasil").textContent = "hasil: " + hasil;
}
function kurang() {
	let num1 = Number(document.getElementById("angka1").value);
	let num2 = Number(document.getElementById("angka2").value);
	let hasil = num1 - num2;
	document.getElementById("hasil").textContent = "hasil: " + hasil;
}
function kali() {
	let num1 = Number(document.getElementById("angka1").value);
	let num2 = Number(document.getElementById("angka2").value);
	let hasil = num1 * num2;
	document.getElementById("hasil").textContent = "hasil: " + hasil;
}
function bagi() {
	let num1 = Number(document.getElementById("angka1").value);
	let num2 = Number(document.getElementById("angka2").value);
	let hasil = num1 / num2;
	document.getElementById("hasil").textContent = "hasil: " + hasil;
}
