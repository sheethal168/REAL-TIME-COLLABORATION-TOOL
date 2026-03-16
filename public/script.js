const socket = io();
const editor = document.getElementById("editor");
const statusText = document.getElementById("status");
const userText = document.getElementById("users");

socket.on("connect", () => {
    statusText.textContent = "Connected";
    statusText.style.color = "green";
});

socket.on("disconnect", () => {
    statusText.textContent = "Disconnected";
    statusText.style.color = "red";
});

socket.on("load-document", (data) => {
    editor.value = data;
});

socket.on("update-text", (data) => {
    editor.value = data;
});

socket.on("user-count", (count) => {
    userText.textContent = `Active Users: ${count}`;
});

editor.addEventListener("input", () => {
    socket.emit("text-change", editor.value);
});