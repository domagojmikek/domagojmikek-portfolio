// DOMAGOJ PORTFOLIO - LIVE CHAT

import { initializeApp, getApps } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    signInAnonymously,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    getDatabase,
    ref,
    onValue,
    push,
    set,
    remove,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

const OWNER_UID = "cz6Y7aqjaxcKEJZDYreRdENO1Qn2";

const firebaseConfig = {
    apiKey: "AIzaSyAWjbKKvO3vrGBh7lDbtv48zmKH47OfiOQ",
    authDomain: "domagojmikek-portfolio.firebaseapp.com",
    databaseURL: "https://domagojmikek-portfolio-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "domagojmikek-portfolio",
    storageBucket: "domagojmikek-portfolio.firebasestorage.app",
    messagingSenderId: "227337932727",
    appId: "1:227337932727:web:f02515d727a0ff3edde232"
};

// Koristimo postojecu Firebase aplikaciju
const portfolio = window.portfolioFirebase;

if (!portfolio) {
    console.error("Portfolio Firebase is not initialized.");
} else {
    startChat();
}

function startChat() {

    const ownerAuth = portfolio.auth;
    const ownerDb = portfolio.db;

    // Zasebna aplikacija za anonimne posjetitelje
    const visitorApp =
        getApps().find(app => app.name === "visitor-chat") ||
        initializeApp(firebaseConfig, "visitor-chat");

    const visitorAuth = getAuth(visitorApp);
    const visitorDb = getDatabase(visitorApp);

    const chatButton =
        document.querySelector(".popup-message");

    if (!chatButton) {
        console.error("Chat button not found.");
        return;
    }

    // Izrada chat prozora
    const chatWindow = document.createElement("div");
    chatWindow.id = "live-chat";
    chatWindow.hidden = true;

    chatWindow.innerHTML = `
        <div class="chat-header">
            <strong id="chat-title">Chat with Domagoj</strong>

            <button type="button" id="close-chat"
                    aria-label="Close chat">✕</button>
        </div>

        <div id="chat-status" role="status"
             aria-live="polite"></div>

        <div id="chat-owner-list" hidden>
            <h4>Active conversations</h4>
            <div id="chat-conversations"></div>

            <button type="button" id="chat-back" hidden>
                Back to conversations
            </button>
        </div>

        <div id="chat-messages" aria-live="polite"></div>

        <form id="chat-form">
            <input id="chat-input"
                   type="text"
                   maxlength="500"
                   required
                   placeholder="Write a message..."
                   aria-label="Message">

            <button type="submit">Send</button>
        </form>

        <button type="button" id="chat-end" hidden>
            End Chat (delete messages)
        </button>
    `;

    document.body.appendChild(chatWindow);

    const el = id =>
        chatWindow.querySelector("#" + id);

    const status = el("chat-status");
    const messages = el("chat-messages");
    const form = el("chat-form");
    const input = el("chat-input");
    const ownerList = el("chat-owner-list");
    const conversations = el("chat-conversations");
    const endButton = el("chat-end");
    const backButton = el("chat-back");

    let online = false;
    let isOwner = false;
    let authReady = false;
    let activeChatId = null;

    let stopMessages = null;
    let stopList = null;
    let sending = false;

    function showStatus(text) {
        status.textContent = text;
    }

    function stopListening() {
        if (stopMessages) {
            stopMessages();
            stopMessages = null;
        }
    }
      // Prikaz poruka u stvarnom vremenu
    function renderMessages(snapshot) {

        messages.replaceChildren();

        const rows = [];

        snapshot.forEach(child => {
            const message = child.val();

            if (message && typeof message.text === "string") {
                rows.push(message);
            }
        });

        rows.sort((a, b) =>
            (a.timestamp || 0) - (b.timestamp || 0)
        );

        rows.forEach(message => {

            const item = document.createElement("p");

            item.className =
                message.sender === OWNER_UID
                    ? "owner-message"
                    : "visitor-message";

            item.textContent = message.text;

            messages.appendChild(item);
        });

        messages.scrollTop = messages.scrollHeight;
    }

    // Odabir razgovora
    function selectConversation(uid) {

        activeChatId = uid;

        stopListening();
        messages.replaceChildren();

        const database = isOwner ? ownerDb : visitorDb;

        const messagesRef = ref(
            database,
            "chats/" + uid + "/messages"
        );

        stopMessages = onValue(messagesRef, snapshot => {

            renderMessages(snapshot);

        }, error => {

            showStatus(
                "Cannot read messages: " + error.code
            );

        });

        ownerList.hidden = !isOwner;
        backButton.hidden = !isOwner;

        messages.hidden = false;
        form.hidden = false;
        endButton.hidden = !isOwner;

        el("chat-title").textContent =
            isOwner ? "Conversation" : "Chat with Domagoj";
    }
    // Automatska promjena teksta prema statusu i jeziku
    function updateChatButton() {
    const lang = document.documentElement.lang
        ?.toLowerCase().startsWith("hr") ? "hr" : "en";

    const text = online
        ? (lang === "hr" ? "Razgovor uživo" : "Live Chat")
        : (lang === "hr" ? "Pošalji poruku" : "Send a Message");

    // Mijenjamo samo tekst, a ikonicu ostavljamo
    const textNode = Array.from(chatButton.childNodes)
        .find(node => node.nodeType === Node.TEXT_NODE);

    if (textNode) {
        textNode.textContent = " " + text;
    } else {
        const label = chatButton.querySelector(".chat-label");

        if (label) {
            label.textContent = text;
        }
    }
} {
        const lang = document.documentElement.lang
            ?.toLowerCase().startsWith("hr") ? "hr" : "en";

        const label = chatButton.querySelector(".chat-label");

if (label) {
    label.textContent = online
        ? (lang === "hr" ? "Razgovor uživo" : "Live Chat")
        : (lang === "hr" ? "Pošalji poruku" : "Send a Message");
}
    }

    // Prati promjenu jezika
    const languageObserver = new MutationObserver(updateChatButton);

    languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang"]
    });
    // Automatsko pracenje online/offline statusa
    onValue(ref(ownerDb, "presence/domagoj"), snapshot => {

        online = snapshot.val() === true;
        updateChatButton();

        if (!online && !isOwner && !chatWindow.hidden) {

            showStatus(
                "Domagoj is offline. Please use the contact form."
            );

            form.hidden = true;

        } else if (online && !isOwner && activeChatId) {

            form.hidden = false;
        }

    });

    // Prepoznavanje vlasnika
    onAuthStateChanged(ownerAuth, user => {

        isOwner = !!user && user.uid === OWNER_UID;
        authReady = true;

        if (isOwner) {

            if (!stopList) {

                stopList = onValue(
                    ref(ownerDb, "chats"),

                    snapshot => {

                        conversations.replaceChildren();

                        let count = 0;

                        snapshot.forEach(child => {

                            if (!child.child("messages").exists()) {
                                return;
                            }

                            count++;

                            const button =
                                document.createElement("button");

                            button.type = "button";

                            button.textContent =
                                "Conversation " + count +
                                " (" + child.key.slice(0, 8) + "…)";

                            button.addEventListener("click", () => {

                                selectConversation(child.key);
                                showStatus("");

                            });

                            conversations.appendChild(button);
                        });

                        if (!count) {
                            conversations.textContent =
                                "No active conversations.";
                        }

                    },

                    error => {
                        showStatus(
                            "Cannot load conversations: " + error.code
                        );
                    }
                );
            }

        } else {

            if (stopList) {
                stopList();
                stopList = null;
            }
        }

    });
      // Otvaranje chata
    chatButton.addEventListener("click", async event => {

        event.preventDefault();

        if (!authReady) {
            showStatus("Checking login. Try again in a moment.");
            return;
        }

        // Ako je Domagoj offline, otvori kontaktni obrazac
        if (!online && !isOwner) {

            chatWindow.hidden = true;

            document.querySelector("#contact")
                ?.scrollIntoView({
                    behavior: "smooth"
                });

            document.querySelector("#message")
                ?.focus({
                    preventScroll: true
                });

            return;
        }

        chatWindow.hidden = false;
        showStatus("");

        if (isOwner) {

            stopListening();
            activeChatId = null;

            ownerList.hidden = false;
            messages.hidden = true;
            form.hidden = true;

            endButton.hidden = true;
            backButton.hidden = true;

            el("chat-title").textContent = "Owner inbox";

        } else {

            try {

                let user = visitorAuth.currentUser;

                if (!user) {
                    const result =
                        await signInAnonymously(visitorAuth);

                    user = result.user;
                }

                selectConversation(user.uid);
                input.focus();

            } catch (error) {

                showStatus(
                    "Chat login failed: " + error.code
                );

                form.hidden = true;
            }
        }
    });

    // Zatvaranje chata
    el("close-chat").addEventListener("click", () => {

        chatWindow.hidden = true;

        stopListening();
        activeChatId = null;

    });

    // Povratak na popis razgovora
    backButton.addEventListener("click", () => {

        stopListening();
        activeChatId = null;

        ownerList.hidden = false;
        messages.hidden = true;
        form.hidden = true;

        endButton.hidden = true;
        backButton.hidden = true;

        el("chat-title").textContent = "Owner inbox";

    });

    // Slanje poruka
    form.addEventListener("submit", async event => {

        event.preventDefault();

        const text = input.value.trim();

        if (
            !activeChatId ||
            !text ||
            text.length > 500 ||
            sending
        ) {
            return;
        }

        if (!online) {
            showStatus(
                "Domagoj is offline. Use the contact form."
            );
            return;
        }

        const uid = isOwner
            ? OWNER_UID
            : visitorAuth.currentUser?.uid;

        if (!uid || (!isOwner && uid !== activeChatId)) {
            showStatus("Login required.");
            return;
        }

        sending = true;

        try {

            const database = isOwner
                ? ownerDb
                : visitorDb;

            const messagesRef = ref(
                database,
                "chats/" + activeChatId + "/messages"
            );

            const newMessageRef = push(messagesRef);

            await set(newMessageRef, {
                text: text,
                sender: uid,
                timestamp: serverTimestamp()
            });

            input.value = "";
            showStatus("");

        } catch (error) {

            showStatus(
                "Message not sent: " + error.code
            );

        } finally {

            sending = false;
        }

    });

    // Zavrsavanje i brisanje razgovora
    endButton.addEventListener("click", async () => {

        if (!isOwner || !activeChatId) {
            return;
        }

        const confirmed = confirm(
            "Delete this conversation permanently?"
        );

        if (!confirmed) {
            return;
        }

        try {

            await remove(
                ref(ownerDb, "chats/" + activeChatId)
            );

            stopListening();
            activeChatId = null;

            ownerList.hidden = false;
            messages.hidden = true;
            form.hidden = true;

            endButton.hidden = true;
            backButton.hidden = true;

            showStatus("Conversation deleted.");

        } catch (error) {

            showStatus(
                "Could not delete: " + error.code
            );
        }

    });

}
