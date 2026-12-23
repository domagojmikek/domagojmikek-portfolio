// DOMAGOJ PORTFOLIO - LIVE CHAT

document.addEventListener("DOMContentLoaded", () => {

    const chatButton =
        document.querySelector(".popup-message");

    if (!chatButton) {
        console.log("Chat button not found");
        return;
    }

    // Izrada prozora za razgovor
    const chatWindow = document.createElement("div");

    chatWindow.id = "live-chat";

    chatWindow.innerHTML = `
        <div class="chat-header">
            <strong>Chat with Domagoj</strong>
            <button type="button" id="close-chat"
                    aria-label="Close chat">✕</button>
        </div>

        <div id="chat-messages">
            <p>Welcome! How can I help you?</p>
        </div>

        <form id="chat-form">
            <input
                type="text"
                id="chat-input"
                placeholder="Write a message..."
                maxlength="500"
                required
            >

            <button type="submit">
                Send
            </button>
        </form>
    `;

    chatWindow.hidden = true;

    document.body.appendChild(chatWindow);

    // Otvaranje chata
    chatButton.addEventListener("click", (event) => {

        event.preventDefault();

        chatWindow.hidden = false;

        document.getElementById("chat-input").focus();

    });

    // Zatvaranje chata
    document.getElementById("close-chat")
        .addEventListener("click", () => {

            chatWindow.hidden = true;

        });

    // Slanje ćemo povezati s Firebaseom
    // tek nakon postavljanja sigurnosnih pravila.
    document.getElementById("chat-form")
        .addEventListener("submit", (event) => {

            event.preventDefault();

            alert("Chat is being configured.");

        });

});
