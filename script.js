const CONTACTS = [
  {
    id: 1,
    name: "Thanu",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=Thanu",
    online: true,
    lastSeen: "online",
    preview: "Hey! Are you coming today? 😊",
    time: "10:22 AM",
    unread: 3,
    messages: [
      { from: "them", text: "Good morning! 🌞", time: "9:45 AM" },
      { from: "me", text: "Morning Thanu! How are you?", time: "9:46 AM" },
      { from: "them", text: "I'm great! Are you coming to college today?", time: "10:10 AM" },
      { from: "me", text: "Yes, see you by 10:30!", time: "10:12 AM" },
      { from: "them", text: "Hey! Are you coming today? 😊", time: "10:22 AM" },
    ]
  },
  {
    id: 2,
    name: "Vishnu",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=Vishnu",
    online: true,
    lastSeen: "online",
    preview: "Bro, did you finish the assignment?",
    time: "9:58 AM",
    unread: 1,
    messages: [
      { from: "them", text: "Hey bro! 👋", time: "9:00 AM" },
      { from: "me", text: "Yo Vishnu! What's up?", time: "9:02 AM" },
      { from: "them", text: "Bro, did you finish the assignment?", time: "9:58 AM" },
    ]
  },
  {
    id: 3,
    name: "Harsha",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=Harsha",
    online: false,
    lastSeen: "last seen today at 8:30 AM",
    preview: "Let's plan the trip 🏕️",
    time: "Yesterday",
    unread: 0,
    messages: [
      { from: "me", text: "Harsha! When is the trip?", time: "Yesterday 7:00 PM" },
      { from: "them", text: "Next weekend I think!", time: "Yesterday 7:05 PM" },
      { from: "them", text: "Let's plan the trip 🏕️", time: "Yesterday 7:06 PM" },
    ]
  },
  {
    id: 4,
    name: "Pavi",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=Pavi",
    online: true,
    lastSeen: "online",
    preview: "Sent you the notes 📚",
    time: "9:15 AM",
    unread: 2,
    messages: [
      { from: "them", text: "Hey Pavi! Can you share the notes?", time: "9:00 AM" },
      { from: "them", text: "Sent you the notes 📚", time: "9:15 AM" },
      { from: "me", text: "Thanks so much! 🙏", time: "9:16 AM" },
    ]
  },
  {
    id: 5,
    name: "Teja",
    avatar: "https://api.dicebear.com/7.x/thumbs/svg?seed=Teja",
    online: false,
    lastSeen: "last seen yesterday",
    preview: "LOL that was so funny 😂",
    time: "Monday",
    unread: 0,
    messages: [
      { from: "me", text: "Did you watch the match?", time: "Monday 8:00 PM" },
      { from: "them", text: "Yes! What a game 🔥", time: "Monday 8:05 PM" },
      { from: "them", text: "LOL that was so funny 😂", time: "Monday 8:10 PM" },
    ]
  }
];

// ════════════════════════════════
// DATA  — Statuses
// ════════════════════════════════
const STATUSES = [
  { contactId: 1, text: "Feeling blessed today! ✨ Good vibes only 🌈", time: "2 minutes ago", viewed: false },
  { contactId: 2, text: "Coding all night 💻🔥 Living the dev life!", time: "15 minutes ago", viewed: false },
  { contactId: 4, text: "Finally done with exams! 🎉🥳 Let's celebrate!", time: "1 hour ago", viewed: true },
  { contactId: 3, text: "Mountains are calling 🏔️ Can't wait for the trip!", time: "3 hours ago", viewed: true },
];

// ════════════════════════════════
// DATA  — Communities
// ════════════════════════════════
const COMMUNITIES = [
  { name: "College Friends 🎓", members: 12, emoji: "🎓", color: "#005C4B" },
  { name: "Study Group 📚", members: 6, emoji: "📚", color: "#1565C0" },
  { name: "Trip Planning 🏕️", members: 8, emoji: "🏕️", color: "#6A1B9A" },
  { name: "Gaming Zone 🎮", members: 20, emoji: "🎮", color: "#BF360C" },
];

// ════════════════════════════════
// DATA  — Calls
// ════════════════════════════════
const CALLS = [
  { contactId: 1, type: "incoming", video: false, time: "Today, 9:30 AM" },
  { contactId: 2, type: "outgoing", video: true, time: "Today, 8:00 AM" },
  { contactId: 3, type: "missed", video: false, time: "Yesterday, 7:45 PM" },
  { contactId: 4, type: "incoming", video: true, time: "Yesterday, 4:10 PM" },
  { contactId: 5, type: "missed", video: false, time: "Monday, 9:00 PM" },
  { contactId: 1, type: "outgoing", video: false, time: "Sunday, 11:00 AM" },
];

// ════════════════════════════════
// DATA  — Starred Messages
// ════════════════════════════════
const STARRED = [
  { contactId: 1, text: "Hey! Are you coming today? 😊", time: "10:22 AM" },
  { contactId: 2, text: "Bro, did you finish the assignment?", time: "9:58 AM" },
  { contactId: 4, text: "Sent you the notes 📚", time: "9:15 AM" },
  { contactId: 3, text: "Let's plan the trip 🏕️", time: "Yesterday" },
  { contactId: 5, text: "LOL that was so funny 😂", time: "Monday" },
];

// ════════════════════════════════
// STATE
// ════════════════════════════════
let currentTab = "chats";
let activeChatId = null;
let toastTimer = null;
let sideMenuOpen = false;

// ════════════════════════════════
// INIT
// ════════════════════════════════
window.addEventListener("DOMContentLoaded", () => {
  renderChatList(CONTACTS);
  renderStatusList();
  renderCommunityList();
  renderCallsList();
  renderStarredList();
  document.addEventListener("click", handleOutsideClick);
});

// ════════════════════════════════
// TAB SWITCHING
// ════════════════════════════════
function showTab(tabName) {
  currentTab = tabName;

  // Update buttons
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });

  // Update panels
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === "tab-" + tabName);
  });

  dismissSideMenu();
}

// ════════════════════════════════
// CHAT LIST
// ════════════════════════════════
function renderChatList(contacts) {
  const list = document.getElementById("chatList");
  list.innerHTML = "";
  contacts.forEach(c => {
    const item = document.createElement("div");
    item.className = "chat-item" + (activeChatId === c.id ? " active" : "");
    item.id = "chat-item-" + c.id;
    item.onclick = () => openChat(c.id);
    item.innerHTML = `
      <div class="avatar">
        <img src="${c.avatar}" alt="${c.name}" />
        ${c.online ? '<span class="online-dot"></span>' : ""}
      </div>
      <div class="chat-meta">
        <div class="chat-row">
          <span class="chat-name">${c.name}</span>
          <span class="chat-time">${c.time}</span>
        </div>
        <div class="chat-last">
          <span class="chat-preview">${c.preview}</span>
          ${c.unread > 0 ? `<span class="unread-badge">${c.unread}</span>` : ""}
        </div>
      </div>`;
    list.appendChild(item);
  });
}

function filterChats(query) {
  const filtered = CONTACTS.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );
  renderChatList(filtered);
}

// ════════════════════════════════
// OPEN / CLOSE CHAT
// ════════════════════════════════
function openChat(id) {
  activeChatId = id;
  const contact = CONTACTS.find(c => c.id === id);
  if (!contact) return;

  // Clear unread
  contact.unread = 0;
  renderChatList(CONTACTS);

  // Update chat header
  document.getElementById("chatHdrName").textContent = contact.name;
  document.getElementById("chatHdrStatus").textContent = contact.online ? "online" : contact.lastSeen;
  const avatarEl = document.getElementById("chatAvatar");
  avatarEl.innerHTML = `<img src="${contact.avatar}" alt="${contact.name}" />`;

  // Render messages
  renderMessages(contact.messages);

  // Show window
  document.getElementById("welcomeState").classList.add("hidden");
  document.getElementById("chatWindow").classList.remove("hidden");

  // Mobile
  document.querySelector(".main-panel").classList.add("chat-open");

  // Focus input
  document.getElementById("msgInput").focus();
}

function closeChat() {
  activeChatId = null;
  document.getElementById("welcomeState").classList.remove("hidden");
  document.getElementById("chatWindow").classList.add("hidden");
  document.querySelector(".main-panel").classList.remove("chat-open");
  renderChatList(CONTACTS);
}

// ════════════════════════════════
// MESSAGES
// ════════════════════════════════
function renderMessages(msgs) {
  const area = document.getElementById("messagesArea");
  area.innerHTML = "";

  area.appendChild(makeDateSep("Today"));

  msgs.forEach(m => {
    const bubble = document.createElement("div");
    bubble.className = "msg-bubble " + (m.from === "me" ? "outgoing" : "incoming");
    bubble.innerHTML = `
      ${m.text}
      <div class="msg-time">
        ${m.time}
        ${m.from === "me" ? '<span class="ticks"><i class="fa-solid fa-check-double"></i></span>' : ""}
      </div>`;
    area.appendChild(bubble);
  });
  area.scrollTop = area.scrollHeight;
}

function makeDateSep(label) {
  const sep = document.createElement("div");
  sep.className = "date-separator";
  sep.textContent = label;
  return sep;
}

function handleEnter(e) {
  if (e.key === "Enter") sendMessage();
}

function sendMessage() {
  const input = document.getElementById("msgInput");
  const text = input.value.trim();
  if (!text || !activeChatId) return;

  const contact = CONTACTS.find(c => c.id === activeChatId);
  const now = new Date();
  const time = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  contact.messages.push({ from: "me", text, time });
  contact.preview = text;
  contact.time = time;

  renderMessages(contact.messages);
  renderChatList(CONTACTS);
  input.value = "";

  // Simulate reply after 1.5s
  setTimeout(() => {
    const replies = [
      "Haha, that's great! 😄",
      "Sure, sounds good! 👍",
      "Okay! Let's do it 🔥",
      "I'll ping you later! 😊",
      "That's awesome news! 🎉",
      "Let me check and get back 🙏",
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];
    const replyTime = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    contact.messages.push({ from: "them", text: reply, time: replyTime });
    contact.preview = reply;
    contact.time = replyTime;
    contact.unread = 0;
    renderMessages(contact.messages);
    renderChatList(CONTACTS);
  }, 1500);
}

// ════════════════════════════════
// STATUS
// ════════════════════════════════
function renderStatusList() {
  const list = document.getElementById("statusList");
  list.innerHTML = "";
  STATUSES.forEach((s, idx) => {
    const contact = CONTACTS.find(c => c.id === s.contactId);
    if (!contact) return;
    const item = document.createElement("div");
    item.className = "status-item";
    item.onclick = () => viewStatus(idx);
    item.innerHTML = `
      <div class="${s.viewed ? "status-ring-viewed" : "status-ring"}">
        <div class="avatar">
          <img src="${contact.avatar}" alt="${contact.name}"/>
        </div>
      </div>
      <div>
        <p class="status-name">${contact.name}</p>
        <p class="status-time">${s.time}</p>
      </div>`;
    list.appendChild(item);
  });
}

function viewStatus(idx) {
  const s = STATUSES[idx];
  const contact = CONTACTS.find(c => c.id === s.contactId);
  if (!contact) return;

  document.getElementById("statusViewAvatar").src = contact.avatar;
  document.getElementById("statusViewName").textContent = contact.name;
  document.getElementById("statusViewTime").textContent = s.time;
  document.getElementById("statusViewMsg").textContent = s.text;

  // Reset animation
  const fill = document.getElementById("statusFill");
  fill.style.animation = "none";
  fill.offsetHeight; // reflow
  fill.style.animation = "";

  document.getElementById("statusOverlay").classList.remove("hidden");
  s.viewed = true;
  renderStatusList();

  // Auto-close after 5s
  setTimeout(closeStatusViewer, 5100);
}

function closeStatusViewer() {
  document.getElementById("statusOverlay").classList.add("hidden");
}

// ════════════════════════════════
// COMMUNITIES
// ════════════════════════════════
function renderCommunityList() {
  const list = document.getElementById("communityList");
  COMMUNITIES.forEach(c => {
    const item = document.createElement("div");
    item.className = "community-item";
    item.onclick = () => showToast(`Opened: ${c.name}`);
    item.innerHTML = `
      <div class="comm-avatar" style="background:${c.color}20; color:${c.color}; font-size:1.5rem;">
        ${c.emoji}
      </div>
      <div>
        <p style="font-weight:600; color:var(--text); font-size:.9rem;">${c.name}</p>
        <p style="font-size:.75rem; color:var(--text-muted); margin-top:3px;">${c.members} members</p>
      </div>
      <i class="fa-solid fa-chevron-right" style="color:var(--text-muted); margin-left:auto; font-size:.8rem;"></i>`;
    list.appendChild(item);
  });
}

// ════════════════════════════════
// CALLS
// ════════════════════════════════
function renderCallsList() {
  const list = document.getElementById("callsList");
  CALLS.forEach(call => {
    const contact = CONTACTS.find(c => c.id === call.contactId);
    if (!contact) return;

    const dirLabel = call.type === "missed" ? "Missed call" :
      call.type === "outgoing" ? "Outgoing call" : "Incoming call";

    const arrowIcon = call.type === "missed" ? "fa-phone-slash" :
      call.type === "outgoing" ? "fa-phone-arrow-up-right" : "fa-phone-arrow-down-left";

    const item = document.createElement("div");
    item.className = "call-item";
    item.innerHTML = `
      <div class="avatar">
        <img src="${contact.avatar}" alt="${contact.name}" />
        ${contact.online ? '<span class="online-dot"></span>' : ""}
      </div>
      <div class="call-info">
        <p class="call-name">${contact.name}</p>
        <p class="call-detail">
          <span class="call-dir ${call.type}">
            <i class="fa-solid ${arrowIcon}"></i> ${dirLabel}
          </span>
          &nbsp;·&nbsp; ${call.time}
        </p>
      </div>
      <div class="call-action">
        ${call.video
        ? `<button class="icon-btn call-video-btn" title="Video call" onclick="showToast('Video calling ${contact.name}...')"><i class="fa-solid fa-video"></i></button>`
        : `<button class="icon-btn" title="Voice call" onclick="showToast('Calling ${contact.name}...')" style="color:var(--green)"><i class="fa-solid fa-phone"></i></button>`
      }
      </div>`;
    list.appendChild(item);
  });
}

// ════════════════════════════════
// STARRED MESSAGES
// ════════════════════════════════
function renderStarredList() {
  const list = document.getElementById("starredList");

  // Header
  const header = document.createElement("div");
  header.style.cssText = "padding:14px 16px;border-bottom:1px solid var(--border);";
  header.innerHTML = `<p style="font-size:.85rem;color:var(--text-muted);">
    <i class="fa-solid fa-star" style="color:#FFD740;margin-right:6px;"></i>
    ${STARRED.length} starred messages
  </p>`;
  list.appendChild(header);

  STARRED.forEach(s => {
    const contact = CONTACTS.find(c => c.id === s.contactId);
    if (!contact) return;

    const item = document.createElement("div");
    item.className = "starred-item";
    item.onclick = () => openChat(contact.id);
    item.innerHTML = `
      <i class="fa-solid fa-star starred-icon"></i>
      <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">
        <div class="avatar" style="width:38px;height:38px;flex-shrink:0;">
          <img src="${contact.avatar}" alt="${contact.name}" />
        </div>
        <div style="min-width:0;flex:1;">
          <p class="starred-msg">"${s.text}"</p>
          <p class="starred-from">
            <span style="color:var(--teal);font-weight:600;">${contact.name}</span>
            &nbsp;·&nbsp; ${s.time}
          </p>
        </div>
      </div>`;
    list.appendChild(item);
  });
}

// ════════════════════════════════
// SIDE MENU
// ════════════════════════════════
function toggleSideMenu() {
  sideMenuOpen = !sideMenuOpen;
  document.getElementById("sideMenu").classList.toggle("hidden", !sideMenuOpen);
}
function dismissSideMenu() {
  sideMenuOpen = false;
  document.getElementById("sideMenu").classList.add("hidden");
}
function handleOutsideClick(e) {
  const menu = document.getElementById("sideMenu");
  if (!menu.contains(e.target) && !e.target.closest(".hdr-icons")) {
    dismissSideMenu();
  }
}

// ════════════════════════════════
// TOAST
// ════════════════════════════════
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
}
