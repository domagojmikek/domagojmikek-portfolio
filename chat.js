// Domagoj portfolio - live chat (Firebase SDK 11.10.0)
import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getDatabase, ref, onValue, push, set, remove, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js';

const OWNER_UID = 'cz6Y7aqjaxcKEJZDYreRdENO1Qn2';

const config = {
  apiKey: 'AIzaSyAWjbKKvO3vrGBh7lDbtv48zmKH47OfiOQ',
  authDomain: 'domagojmikek-portfolio.firebaseapp.com',
  databaseURL: 'https://domagojmikek-portfolio-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'domagojmikek-portfolio',
  storageBucket: 'domagojmikek-portfolio.firebasestorage.app',
  messagingSenderId: '227337932727',
  appId: '1:227337932727:web:f02515d727a0ff3edde232'
};

const ownerApp = window.portfolioFirebase?.app;

if (!ownerApp) {
  console.error('Portfolio Firebase is not initialized. Check the module in index.html.');
} else {
  startChat();
}

function startChat() {
  const ownerAuth = window.portfolioFirebase.auth;
  const ownerDb = window.portfolioFirebase.db;

  const visitorApp = getApps().find(a => a.name === 'visitor-chat')
    || initializeApp(config, 'visitor-chat');

  const visitorAuth = getAuth(visitorApp);
  const visitorDb = getDatabase(visitorApp);

  const launch = document.querySelector('.popup-message');
  if (!launch) return;

  const root = document.createElement('div');
  root.id = 'live-chat';
  root.hidden = true;

  root.innerHTML = `
    <div class="chat-header">
      <strong id="chat-title">Chat with Domagoj</strong>
      <button type="button" id="close-chat" aria-label="Close chat">✕</button>
    </div>

    <div id="chat-status" role="status" aria-live="polite"></div>

    <div id="chat-owner-list" hidden>
      <h4>Active conversations</h4>
      <div id="chat-conversations"></div>
      <button type="button" id="chat-back" hidden>Back to conversations</button>
    </div>

    <div id="chat-messages" aria-live="polite"></div>

    <form id="chat-form">
      <input
        id="chat-input"
        type="text"
        maxlength="500"
        required
        placeholder="Write a message..."
        aria-label="Message"
      >
      <button type="submit">Send</button>
    </form>

    <button type="button" id="chat-end" hidden>
      End Chat (delete messages)
    </button>
  `;

  document.body.append(root);

  const el = id => root.querySelector('#' + id);

  const status = el('chat-status');
  const messages = el('chat-messages');
  const form = el('chat-form');
  const input = el('chat-input');
  const ownerList = el('chat-owner-list');
  const conversations = el('chat-conversations');
  const end = el('chat-end');
  const back = el('chat-back');

  let online = false;
  let owner = false;
  let authReady = false;
  let activeId = null;

  let stopMessages = null;
  let stopList = null;
  let busy = false;

  const setStatus = text => {
    status.textContent = text;
  };

  const stopChatMessages = () => {
    if (stopMessages) stopMessages();
    stopMessages = null;
  };

  const renderMessages = snapshot => {
    messages.replaceChildren();

    const rows = [];

    snapshot.forEach(child => {
      const m = child.val();

      if (m && typeof m.text === 'string') {
        rows.push(m);
      }
    });

    rows.sort((a, b) =>
      (a.timestamp || 0) - (b.timestamp || 0)
    );

    rows.forEach(m => {
      const item = document.createElement('p');

      item.className = m.sender === OWNER_UID
        ? 'owner-message'
        : 'visitor-message';

      // Siguran prikaz poruka bez HTML interpretacije
      item.textContent = m.text;

      messages.append(item);
    });

    messages.scrollTop = messages.scrollHeight;
  };

  function selectConversation(uid) {
    activeId = uid;

    stopChatMessages();
    messages.replaceChildren();

    stopMessages = onValue(
      ref(
        owner ? ownerDb : visitorDb,
        `chats/${uid}/messages`
      ),

      snap => {
        if (!snap.exists() && owner) {
          setStatus('Conversation ended or empty.');
        }

        renderMessages(snap);
      },

      err => {
        setStatus('Cannot read messages: ' + err.code);
      }
    );

    ownerList.hidden = !owner;
    back.hidden = !owner;

    messages.hidden = false;
    form.hidden = false;
    end.hidden = !owner;

    el('chat-title').textContent = owner
      ? 'Conversation'
      : 'Chat with Domagoj';
  }

  // Pracenje online/offline statusa
  onValue(
    ref(ownerDb, 'presence/domagoj'),

    snap => {
      online = snap.val() === true;

      if (!online && !owner && !root.hidden) {
        setStatus(
          'Domagoj is offline. Please use the contact form.'
        );

        form.hidden = true;

      } else if (online && !owner && activeId) {
        form.hidden = false;
      }
    },

    err => {
      setStatus('Status unavailable: ' + err.code);
    }
  );

  // Prepoznavanje vlasnika
  onAuthStateChanged(ownerAuth, user => {
    owner = !!user && user.uid === OWNER_UID;
    auth
