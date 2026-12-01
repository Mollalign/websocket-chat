
const socket = new WebSocket("ws://127.0.0.1:8000/ws");

const status = document.getElementById("status");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");

// When connection is established
socket.onopen = () => {
    status.textContent = "Connected";
    console.log("WebSocket connected");
};

// When a message arrives from the server
socket.onmessage = (event) => {
    const li = document.createElement("li");

    li.textContent = event.data;

    messages.appendChild(li);
};

// When the connection closes
socket.onclose = () => {
    status.textContent = "Disconnected";
};

// When an error occurs
socket.onerror = (error) => {
    console.error("WebSocket error:", error);
};

// Send a message
sendButton.addEventListener("click", () => {
    const message = messageInput.value.trim();

    if (!message) return;

    if (socket.readyState !== WebSocket.OPEN) {
        console.log("WebSocket is not connected");
        return;
    }

    socket.send(message);

    messageInput.value = "";
});
