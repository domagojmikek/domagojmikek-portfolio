// DOMAGOJ PORTFOLIO - LIVE CHAT
// Firebase moduli za live chat
import { initializeApp, getApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    signInAnonymously,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    getDatabase,
    ref,
    push,
    set,
    onValue,
    remove,
    onDisconnect,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

document.addEventListener("DOMContentLoaded", () => {

    const chatButton =
        document.querySelector(".popup-message");

    if (!chatButton) {
        console.log("Chat button not found");
        return;
    }
const firebaseConfig = {
    apiKey: "AIzaSyAWjbKKvO3vrGBh7lDbtv48zmKH47OfiOQ",
    authDomain: "domagojmikek-portfolio.firebaseapp.com",
    databaseURL: "https://domagojmikek-portfolio-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "domagojmikek-portfolio",
    storageBucket: "domagojmikek-portfolio.firebasestorage.app",
    messagingSenderId: "227337932727",
    appId: "1:227337932727:web:f02515d727a0ff3edde232"
};

const OWNER_UID = "cz6Y7aqjaxcKEJZDYreRdENO1Qn2";
// Postojeca Firebase aplikacija
const mainApp = window.portfolioFirebase.app;

// Postojeca vlasnicka prijava
const ownerAuth = getAuth(mainApp);
// Prepoznavanje vlasnika stranice
let isOwner = false;

onAuthStateChanged(ownerAuth, (user) => {
    isOwner = user !== null && user.uid === OWNER_UID;

    console.log(
        isOwner
            ? "Owner connected"
            : "Visitor connected"
    );
});
// Zasebna Firebase aplikacija za posjetitelje
const visitorApp = initializeApp(
    firebaseConfig,
    "visitor-chat"
);

// Anonimna prijava posjetitelja
const visitorAuth = getAuth(visitorApp);
// Anonimna prijava posjetitelja
async function loginVisitor() {

    if (isOwner) {
        return null;
    }

    try {
        if (visitorAuth.currentUser) {
            return visitorAuth.currentUser;
        }

        const result = await signInAnonymously(visitorAuth);

        return result.user;

    } catch (error) {
        console.error("Visitor login failed:", error);
        return null;
    }
}
// Firebase baza
const db = getDatabase(mainApp);
    // Zasebna veza s bazom za anonimne posjetitelje
const visitorDb = getDatabase(visitorApp);
// Provjera je li Domagoj online
const presenceRef = ref(db, "presence/domagoj");

let domagojOnline = false;

onValue(presenceRef, (snapshot) => {
    domagojOnline = snapshot.val() === true;
});    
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

// Otvaranje chata ovisno o online statusu
chatButton.addEventListener("click", (event) => {

    event.preventDefault();

    if (domagojOnline) {

        // Domagoj je online - otvori chat
        chatWindow.hidden = false;

        document.getElementById("chat-input").focus();

    } else {

        // Domagoj je offline - otvori kontaktni obrazac
        chatWindow.hidden = true;

        document.getElementById("contact")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        document.getElementById("message")?.focus({
            preventScroll: true
        });

    }

});
    // Zatvaranje chata
    document.getElementById("close-chat")
        .addEventListener("click", () => {

            chatWindow.hidden = true;

        });
// Prikaz poruka u stvarnom vremenu
let unsubscribeMessages = null;

function listenToMessages(user) {

    if (unsubscribeMessages) {
        unsubscribeMessages();
    }

    const messagesRef = ref(
        visitorDb,
        "chats/" + user.uid + "/messages"
    );

    unsubscribeMessages = onValue(messagesRef, (snapshot) => {

        const messagesContainer =
            document.getElementById("chat-messages");

        messagesContainer.innerHTML = "";

        snapshot.forEach((child) => {

            const message = child.val();

            const messageElement =
                document.createElement("p");

            messageElement.textContent = message.text;

            messageElement.className =
                message.sender === user.uid
                    ? "my-message"
                    : "other-message";

            messagesContainer.appendChild(messageElement);

        });

        messagesContainer.scrollTop =
            messagesContainer.scrollHeight;

    });

}
// Slanje poruka u Firebase
document.getElementById("chat-form")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const input = document.getElementById("chat-input");
        const message = input.value.trim();

        if (!message || message.length > 500) return;

        if (!domagojOnline) {
            alert("Domagoj is currently offline.");
            return;
        }

        try {
            // Vlasnik ne koristi anonimni chat
if (isOwner) {
    alert("Owner chat interface will be available soon.");
    return;
}
            const user = await loginVisitor();

            if (!user) {
                alert("Unable to connect to chat.");
                return;
            }
// Pokreni prikaz poruka za ovog posjetitelja
listenToMessages(user);
            const messagesRef = ref(
                visitorDb,
                "chats/" + user.uid + "/messages"
            );

            const newMessageRef = push(messagesRef);

            await set(newMessageRef, {
                text: message,
                sender: user.uid,
                timestamp: serverTimestamp()
            });

            input.value = "";

        } catch (error) {
            console.error("Message error:", error);
            alert("Message could not be sent.");
        }

    });

});
