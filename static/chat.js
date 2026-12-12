
var chatbox = document.getElementById("chat");
var messageInput = document.getElementById("message");
var sendbutton = document.getElementById("send-btn");


function addMessage(text, who) {

    var newMessage = document.createElement("div");

    newMessage.className = "message " + who;

    newMessage.innerText = text;

    chatbox.appendChild(newMessage);
}


function sendMessage() {

    var text = messageInput.value.trim();

    if (text === "") {
        return;
    }

    addMessage(text, "user");

    messageInput.value = "";

    fetch("/chat", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: text
        })
    })

    .then(function(response) {
        return response.json();
    })

    .then(function(data) {

        addMessage(data.reply, "bot");

    })

    .catch(function(error) {

        console.error("Error:", error);

        addMessage("Something went wrong!", "bot");

    });
}


sendbutton.onclick = sendMessage;


messageInput.onkeydown = function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

};
