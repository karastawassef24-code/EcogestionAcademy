const ADMIN_EMAIL = "admin@ecogestion.tn";
const ADMIN_PASSWORD = "admin123";
const API_TOKEN_KEY = "ega_api_token";

const adminSubjects = [
  {
    slug: "mathematique",
    name: "Mathématiques",
    chapters: [
      "Suites réelles",
      "Étude de fonctions",
      "Logarithme népérien et fonctions exponentielles",
      "Calcul intégral",
      "Probabilités",
      "Statistiques à deux variables",
      "Matrices et systèmes d'équations linéaires",
      "Théorie des graphes",
    ],
  },
  {
    slug: "gestion",
    name: "Gestion",
    chapters: [
      "Chapitre 1 : L'entreprise et son environnement",
      "Chapitre 2 : La fonction approvisionnement (Gestion des stocks)",
      "Chapitre 3 : La fonction production",
      "Chapitre 4 : La fonction commerciale",
      "Chapitre 5 : La fonction ressources humaines",
      "Chapitre 6 : La fonction financière",
    ],
  },
  {
    slug: "economie",
    name: "Économie",
    chapters: [
      "THÈME 1 : Le comportement et l'équilibre du consommateur",
      "THÈME 2 : Le comportement et l'équilibre du producteur",
      "THÈME 3 : La croissance économique et le développement durable",
      "THÈME 4 : Les grands déséquilibres macroéconomiques et le rôle de l'État",
    ],
  },
  {
    slug: "geographie",
    name: "الجغرافية",
    chapters: [
      "المحور الأول: مجال عالمي مترابط و متفاوت",
      "المحور الثاني: الأقطاب المتحكمة في المجال العالمي",
      "المحور الثالث: الجنوب (البرازيل)",
    ],
  },
  {
    slug: "histoire",
    name: "التاريخ",
    chapters: [
      "المحور الأول: العالم المعاصر من 1914 إلى 1945",
      "المحور الثاني: العالم المعاصر بعد 1945",
    ],
  },
  {
    slug: "arabe",
    name: "العربية",
    chapters: [
      "المحور الأول: من شواغل الفكر العربي الحديث والمعاصر",
      "المحور الثاني: في الفن والأدب",
      "المحور الثالث: من قضايا الراهن",
    ],
  },
  {
    slug: "francais",
    name: "Français",
    chapters: [
      "Module n°1 : Souvenirs et nostalgie",
      "Module n°2 : Histoires d'amour",
      "Module n°3 : Liberté, j'écris ton nom...",
      "Module n°4 : Guerre et paix",
    ],
  },
  {
    slug: "anglais",
    name: "Anglais",
    chapters: [
      "Unit 1: Education & School Life",
      "Unit 2: Science and Technology / Cyber-Crime",
      "Unit 3: Ecology and Environment",
      "Unit 4: Society and Global Issues / Urban Migration",
    ],
  },
  {
    slug: "philosophie",
    name: "Philosophie",
    chapters: [
      "المحور الأول: الإنساني بين الكثرة والوحدة",
      "المحور الثاني: الدولة والمواطنة",
      "المحور الثالث: في المعرفة والقيم",
    ],
  },
  {
    slug: "informatique",
    name: "Informatique",
    chapters: ["Algorithmique", "Structures de donnees", "Bases de donnees", "Tableur", "Web", "Applications"],
  },
  {
    slug: "option",
    name: "Option",
    chapters: ["Chapitre 1", "Chapitre 2", "Chapitre 3", "Chapitre 4", "Chapitre 5", "Chapitre 6"],
  },
];

const adminStore = {
  users: JSON.parse(localStorage.getItem("ega_users") || "[]"),
  requests: JSON.parse(localStorage.getItem("ega_requests") || "[]"),
  documents: JSON.parse(localStorage.getItem("ega_documents") || "[]"),
  alerts: JSON.parse(localStorage.getItem("ega_security_alerts") || "[]"),
  chats: JSON.parse(localStorage.getItem("ega_chats") || "[]"),
  passwordResets: JSON.parse(localStorage.getItem("ega_password_resets") || "[]"),
  adminSession: localStorage.getItem("ega_admin_session"),
};

let soundEnabled = localStorage.getItem("ega_admin_sound") === "true";
let knownPendingIds = [];
let knownAlertIds = [];
let knownChatIds = [];
let knownResetIds = [];
let audioContext;
let pendingApprovalRequestId = "";

ensureAdminAccount();
setupAdminLogin();
protectAdminDashboard();
renderAdminDashboard();
renderPasswordResets();
setupPdfManagement();
setupNotificationWatcher();
setupSoundButton();
setupPremiumDialog();
setupAdminLogout();

function ensureAdminAccount() {
  if (adminStore.users.some((user) => user.email === ADMIN_EMAIL)) return;

  adminStore.users.push({
    id: "admin-user",
    name: "Administrateur",
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: "admin",
    premium: true,
  });
  saveUsers();
}

function setupAdminLogin() {
  const form = document.getElementById("adminLoginForm");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("adminEmail").value.trim().toLowerCase();
    const password = document.getElementById("adminPassword").value;
    const backendLogin = await signInBackendAdmin(email, password).catch((error) => ({ error }));
    const admin =
      backendLogin?.user ||
      (backendLogin?.error && isBackendHost()
        ? null
        : isFirebaseReady()
        ? await signInFirebaseAdmin(email, password).catch((error) => {
          showToast(getAdminFirebaseMessage(error));
          return null;
        })
        : adminStore.users.find(
          (user) => user.email === email && user.password === password && user.role === "admin"
        ));

    if (!admin) {
      showToast(backendLogin?.error?.message || "Acces refuse. Ce portail est reserve a l'admin.");
      return;
    }

    localStorage.setItem("ega_admin_session", admin.id);
    window.location.href = "admin-dashboard.html";
  });
}

function protectAdminDashboard() {
  const isProtectedAdminPage = Boolean(document.querySelector("[data-admin-page]"));
  if (!isProtectedAdminPage) return;

  const admin = adminStore.users.find(
    (user) => user.id === adminStore.adminSession && user.role === "admin"
  );

  if (!admin) {
    window.location.replace("admin-login.html");
  }
}

async function signInFirebaseAdmin(email, password) {
  const credential = await firebaseServices.auth.signInWithEmailAndPassword(email, password);
  const snapshot = await firebaseServices.db.collection("users").doc(credential.user.uid).get();
  const profile = snapshot.exists ? snapshot.data() : null;

  if (profile?.role !== "admin") {
    await firebaseServices.auth.signOut();
    throw new Error("Ce compte n'a pas le role admin.");
  }

  const admin = { id: credential.user.uid, ...profile };
  upsertAdminLocalUser(admin);
  saveUsers();
  return admin;
}

async function signInBackendAdmin(email, password) {
  const response = await adminApiRequest("/api/admin/login", {
    method: "POST",
    body: { email, password },
  });
  localStorage.setItem(API_TOKEN_KEY, response.token);
  upsertAdminLocalUser(response.user);
  saveUsers();
  return response.user;
}

function isBackendHost() {
  return location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.hostname.endsWith(".onrender.com");
}

function upsertAdminLocalUser(user) {
  const index = adminStore.users.findIndex((item) => item.id === user.id || item.email === user.email);
  if (index >= 0) {
    adminStore.users[index] = { ...adminStore.users[index], ...user };
  } else {
    adminStore.users.push(user);
  }
}

function getAdminFirebaseMessage(error) {
  return {
    "auth/invalid-email": "Email admin invalide.",
    "auth/invalid-credential": "Email ou mot de passe admin incorrect.",
    "auth/user-not-found": "Compte admin introuvable.",
    "auth/wrong-password": "Mot de passe admin incorrect.",
  }[error?.code] || `Acces refuse: ${error?.message || "operation impossible"}`;
}

function renderAdminDashboard() {
  const stats = document.getElementById("adminStats");
  if (!stats) return;

  const students = adminStore.users.filter((user) => user.role !== "admin");
  const premiumStudents = students.filter((user) => user.premium);
  const pendingRequests = adminStore.requests.filter((request) => request.status === "pending");
  const activePasswordResets = JSON.parse(localStorage.getItem("ega_password_resets") || "[]").filter(
    (request) => !request.used
  );
  const unreadChats = JSON.parse(localStorage.getItem("ega_chats") || "[]").filter(
    (message) => message.from === "student" && !message.readByAdmin
  );

  stats.innerHTML = `
    <article class="stat"><strong>${students.length}</strong><span>Eleves inscrits</span></article>
    <article class="stat"><strong>${premiumStudents.length}</strong><span>Abonnements premium</span></article>
    <article class="stat"><strong>${pendingRequests.length}</strong><span>Demandes en attente</span></article>
    <article class="stat"><strong>${activePasswordResets.length}</strong><span>Codes mot de passe</span></article>
    <article class="stat"><strong>${unreadChats.length}</strong><span>Messages aide</span></article>
  `;

  renderRequests();
  renderPasswordResets();
  renderSecurityAlerts();
  renderAdminChats();
  renderStudents();
  renderPdfList();
  setupAdminLogout();
}

function setupNotificationWatcher() {
  if (!document.querySelector("[data-admin-page]")) return;

  knownPendingIds = adminStore.requests
    .filter((request) => request.status === "pending")
    .map((request) => request.id);
  knownAlertIds = JSON.parse(localStorage.getItem("ega_security_alerts") || "[]").map((alert) => alert.id);
  knownChatIds = JSON.parse(localStorage.getItem("ega_chats") || "[]").map((message) => message.id);
  knownResetIds = JSON.parse(localStorage.getItem("ega_password_resets") || "[]").map((request) => request.id);

  setInterval(() => {
    const latestRequests = JSON.parse(localStorage.getItem("ega_requests") || "[]");
    const latestAlerts = JSON.parse(localStorage.getItem("ega_security_alerts") || "[]");
    const latestChats = JSON.parse(localStorage.getItem("ega_chats") || "[]");
    const latestResets = JSON.parse(localStorage.getItem("ega_password_resets") || "[]");
    const pendingIds = latestRequests
      .filter((request) => request.status === "pending")
      .map((request) => request.id);
    const newPendingIds = pendingIds.filter((id) => !knownPendingIds.includes(id));
    const alertIds = latestAlerts.map((alert) => alert.id);
    const newAlertIds = alertIds.filter((id) => !knownAlertIds.includes(id));
    const chatIds = latestChats.map((message) => message.id);
    const newStudentChatIds = latestChats
      .filter((message) => message.from === "student" && !knownChatIds.includes(message.id))
      .map((message) => message.id);
    const resetIds = latestResets.map((request) => request.id);
    const newResetIds = resetIds.filter((id) => !knownResetIds.includes(id));

    if (newPendingIds.length > 0) {
      adminStore.requests = latestRequests;
      knownPendingIds = pendingIds;
      renderAdminDashboard();
      showToast("Nouvelle demande D17 recue.");
      playNotificationSound();
    }

    if (newAlertIds.length > 0) {
      adminStore.alerts = latestAlerts;
      knownAlertIds = alertIds;
      renderAdminDashboard();
      showToast("Alerte securite: tentative de capture/copie detectee.");
      playNotificationSound();
    }

    if (newStudentChatIds.length > 0) {
      adminStore.chats = latestChats;
      knownChatIds = chatIds;
      renderAdminDashboard();
      showToast("Nouveau message d'aide recu.");
      playNotificationSound();
    }

    if (newResetIds.length > 0) {
      adminStore.passwordResets = latestResets;
      knownResetIds = resetIds;
      renderAdminDashboard();
      showToast("Nouvelle demande de mot de passe oubliee.");
      playNotificationSound();
    }
  }, 2500);
}

function setupSoundButton() {
  const button = document.getElementById("enableSoundButton");
  if (!button) return;

  button.textContent = soundEnabled ? "Sonnerie active" : "Activer sonnerie";
  button.addEventListener("click", () => {
    soundEnabled = true;
    localStorage.setItem("ega_admin_sound", "true");
    playNotificationSound();
    button.textContent = "Sonnerie active";
    showToast("Sonnerie admin activee.");
  });
}

function playNotificationSound() {
  if (!soundEnabled) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  audioContext ||= new AudioContextClass();
  const now = audioContext.currentTime;
  playTone(now, 740, 0.12);
  playTone(now + 0.16, 980, 0.16);
}

function playTone(startTime, frequency, duration) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.frequency.value = frequency;
  oscillator.type = "sine";
  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.03);
}

async function renderRequests() {
  const grid = document.getElementById("adminRequests");
  const badge = document.getElementById("pendingBadge");
  if (!grid) return;

  adminStore.requests = await loadPremiumRequests();
  const pendingCount = adminStore.requests.filter((request) => request.status === "pending").length;
  if (badge) badge.textContent = `${pendingCount} en attente`;

  if (!adminStore.requests.length) {
    grid.innerHTML = `<article class="request-card"><h3>Aucune notification</h3><p>Les captures D17 envoyees par les eleves apparaitront ici.</p></article>`;
    return;
  }

  grid.innerHTML = adminStore.requests
    .map(
      (request) => `
        <article class="request-card">
          <span class="tag">${request.status === "approved" ? "Acceptee" : request.status === "rejected" ? "Refusee" : "En attente"}</span>
          <h3>${request.userName}</h3>
          <p><strong>Email:</strong> ${request.userEmail}</p>
          <p>${request.message || "Aucun message ajoute."}</p>
          <p class="muted">${request.createdAt}</p>
          <img class="proof-preview" src="${request.image}" alt="Capture D17 de ${request.userName}" />
          ${renderRequestActions(request)}
        </article>
      `
    )
    .join("");

  grid.querySelectorAll("[data-approve]").forEach((button) => {
    button.addEventListener("click", () => openPremiumDialog(button.dataset.approve));
  });
  grid.querySelectorAll("[data-reject]").forEach((button) => {
    button.addEventListener("click", () => rejectRequest(button.dataset.reject));
  });
}

async function loadPremiumRequests() {
  const backendRequests = await adminApiRequest("/api/admin/requests").catch(() => null);
  if (backendRequests?.requests) return backendRequests.requests;
  return adminStore.requests;
}

function renderRequestActions(request) {
  if (request.status !== "pending") {
    return `<div class="request-result">${request.status === "approved" ? "Demande acceptee" : "Demande refusee"}</div>`;
  }

  return `
    <div class="request-actions">
      <button class="approve" type="button" data-approve="${request.id}">Accepter</button>
      <button class="reject" type="button" data-reject="${request.id}">Refuser</button>
    </div>
  `;
}

function renderStudents() {
  const table = document.getElementById("studentTable");
  if (!table) return;

  const students = adminStore.users.filter((user) => user.role !== "admin");
  if (!students.length) {
    table.innerHTML = `<p class="muted">Aucun eleve inscrit pour le moment.</p>`;
    return;
  }

  table.innerHTML = `
    <div class="student-row student-row-head">
      <span>Nom</span>
      <span>Email</span>
      <span>Infos</span>
      <span>Statut</span>
      <span>Action</span>
    </div>
    ${students
      .map(
        (student) => `
          <div class="student-row">
            <span class="student-identity">${renderAdminAvatar(student)} ${student.name}</span>
            <span>${student.email}</span>
            <span>${student.region || "Region non definie"} - ${student.gender || "Genre non defini"}</span>
            <span class="tag">${student.premium ? `Premium - ${getRemainingSubscriptionDays(student)} j` : "Gratuit"}</span>
            <button class="btn secondary" type="button" data-toggle-premium="${student.id}">
              ${student.premium ? "Retirer premium" : "Activer premium"}
            </button>
          </div>
        `
      )
      .join("")}
  `;

  table.querySelectorAll("[data-toggle-premium]").forEach((button) => {
    button.addEventListener("click", () => togglePremium(button.dataset.togglePremium));
  });
}

async function renderPasswordResets() {
  const list = document.getElementById("passwordResetList");
  const badge = document.getElementById("resetBadge");
  if (!list) return;

  adminStore.passwordResets = await loadPasswordResets();
  const activeCount = adminStore.passwordResets.filter((request) => !request.used).length;
  if (badge) badge.textContent = `${activeCount} demandes`;

  if (!adminStore.passwordResets.length) {
    list.innerHTML = `<p class="muted">Aucune demande de mot de passe oublie pour le moment.</p>`;
    return;
  }

  list.innerHTML = adminStore.passwordResets
    .map(
      (request) => `
        <article class="password-reset-card">
          <span class="tag">${getPasswordResetStatusLabel(request)}</span>
          <h3>${request.userName}</h3>
          <p><strong>Email eleve:</strong> ${request.userEmail}</p>
          <p><strong>Envoye depuis:</strong> ${request.fromEmail || "ecogestionacademytn@gmail.com"}</p>
          <p class="muted">${request.createdAt}</p>
          <div class="verification-code">${request.code}</div>
          <p class="muted">
            ${
              request.used
                ? `Mot de passe change le ${request.usedAt || "date non definie"}.`
                : getPasswordResetAdminMessage(request)
            }
          </p>
        </article>
      `
    )
    .join("");
}

async function loadPasswordResets() {
  const backendResets = await adminApiRequest("/api/admin/password-resets").catch(() => null);
  if (backendResets?.resets) return backendResets.resets;

  if (!isFirebaseReady()) {
    return JSON.parse(localStorage.getItem("ega_password_resets") || "[]");
  }

  try {
    const snapshot = await firebaseServices.db.collection("passwordResets").get();
    return snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  } catch (error) {
    showToast(`Lecture Firebase impossible: ${error.message}`);
    return JSON.parse(localStorage.getItem("ega_password_resets") || "[]");
  }
}

async function adminApiRequest(path, { method = "GET", body, token = localStorage.getItem(API_TOKEN_KEY) } = {}) {
  const response = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Erreur backend.");
  return data;
}

function getPasswordResetStatusLabel(request) {
  if (request.used) return "Utilise";
  if (request.status === "email-sent") return "Email envoye";
  if (request.status === "email-not-configured") return "Email a configurer";
  return "En attente";
}

function getPasswordResetAdminMessage(request) {
  if (request.status === "email-sent") {
    return `Le code a ete envoye automatiquement a l'eleve le ${request.emailSentAt || request.createdAt}.`;
  }

  return request.emailError
    ? `Email automatique non envoye: ${request.emailError}`
    : "Code genere. Configure le service email pour l'envoi automatique.";
}

function setupPremiumDialog() {
  const dialog = document.getElementById("premiumDialog");
  const form = document.getElementById("premiumDurationForm");
  const cancel = document.getElementById("cancelPremiumDialog");
  if (!dialog || !form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const days = Number(document.getElementById("premiumDaysInput").value);
    if (!days || days < 1) {
      showToast("Choisis un nombre de jours valide.");
      return;
    }

    approveRequest(pendingApprovalRequestId, days);
    pendingApprovalRequestId = "";
    dialog.close();
  });

  cancel?.addEventListener("click", () => {
    pendingApprovalRequestId = "";
    dialog.close();
  });
}

function openPremiumDialog(requestId) {
  pendingApprovalRequestId = requestId;
  const dialog = document.getElementById("premiumDialog");
  const input = document.getElementById("premiumDaysInput");
  if (!dialog || !input) return;

  input.value = 330;
  dialog.showModal();
  input.focus();
}

function renderAdminAvatar(user) {
  if (user.profilePhoto) {
    return `<img class="profile-avatar" src="${user.profilePhoto}" alt="Photo de ${user.name}" />`;
  }

  return `<span class="profile-avatar profile-avatar-fallback">${user.name?.charAt(0)?.toUpperCase() || "E"}</span>`;
}

function renderSecurityAlerts() {
  const panel = document.getElementById("securityAlerts");
  if (!panel) return;

  const alerts = JSON.parse(localStorage.getItem("ega_security_alerts") || "[]");
  if (!alerts.length) {
    panel.innerHTML = `<p class="muted">Aucune alerte securite.</p>`;
    return;
  }

  panel.innerHTML = alerts
    .map(
      (alert) => `
        <article class="security-alert-card">
          <span class="tag">Alerte</span>
          <h3>${alert.reason}</h3>
          <p><strong>Eleve:</strong> ${alert.userName} - ${alert.userEmail}</p>
          <p><strong>Document:</strong> ${alert.documentTitle}</p>
          <p class="muted">${alert.createdAt}</p>
        </article>
      `
    )
    .join("");
}

function renderAdminChats() {
  const list = document.getElementById("adminChatList");
  const badge = document.getElementById("chatBadge");
  if (!list) return;

  adminStore.chats = JSON.parse(localStorage.getItem("ega_chats") || "[]");
  const unread = adminStore.chats.filter((message) => message.from === "student" && !message.readByAdmin);
  if (badge) badge.textContent = `${unread.length} non lus`;

  if (!adminStore.chats.length) {
    list.innerHTML = `<p class="muted">Aucun message d'aide pour le moment.</p>`;
    return;
  }

  const conversations = groupChatsByStudent(adminStore.chats);
  list.innerHTML = conversations
    .map(
      (conversation) => `
        <article class="admin-chat-card">
          <div class="chat-card-heading">
            <div>
              <h3>${conversation.userName}</h3>
              <p>${conversation.userEmail}</p>
            </div>
            <span class="tag">${conversation.unreadCount} non lus</span>
          </div>
          <div class="admin-chat-thread">
            ${conversation.messages
              .map(
                (message) => `
                  <div class="chat-message ${message.from === "admin" ? "admin-message" : "student-message"}">
                    <strong>${message.from === "admin" ? "Admin" : message.userName}</strong>
                    <p>${message.text || "Document envoye."}</p>
                    ${renderAdminAttachment(message.attachment)}
                    <small>${message.createdAt}</small>
                  </div>
                `
              )
              .join("")}
          </div>
          <form class="admin-reply-form" data-reply-user="${conversation.userId}">
            <textarea rows="3" placeholder="Repondre a ${conversation.userName}"></textarea>
            <button class="btn primary" type="submit">Repondre</button>
          </form>
        </article>
      `
    )
    .join("");

  list.querySelectorAll(".admin-reply-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      sendAdminReply(form.dataset.replyUser, form.querySelector("textarea").value.trim());
      form.querySelector("textarea").value = "";
    });
  });

  markChatsAsRead();
}

function groupChatsByStudent(messages) {
  const groups = new Map();
  messages.forEach((message) => {
    if (!groups.has(message.userId)) {
      groups.set(message.userId, {
        userId: message.userId,
        userName: message.userName,
        userEmail: message.userEmail,
        unreadCount: 0,
        messages: [],
      });
    }

    const group = groups.get(message.userId);
    group.messages.push(message);
    if (message.from === "student" && !message.readByAdmin) group.unreadCount += 1;
  });

  return [...groups.values()].reverse();
}

function renderAdminAttachment(attachment) {
  if (!attachment) return "";
  return `<a class="chat-attachment" href="${attachment.data}" target="_blank" rel="noopener">${attachment.name}</a>`;
}

function sendAdminReply(userId, text) {
  if (!text) {
    showToast("Ecris une reponse avant d'envoyer.");
    return;
  }

  const student = adminStore.users.find((user) => user.id === userId);
  if (!student) return;

  adminStore.chats.push({
    id: crypto.randomUUID(),
    userId,
    userName: student.name,
    userEmail: student.email,
    from: "admin",
    text,
    attachment: null,
    createdAt: new Date().toLocaleString("fr-FR"),
    readByAdmin: true,
  });
  saveChats();
  renderAdminChats();
  showToast("Reponse envoyee.");
}

function markChatsAsRead() {
  let changed = false;
  adminStore.chats.forEach((message) => {
    if (message.from === "student" && !message.readByAdmin) {
      message.readByAdmin = true;
      changed = true;
    }
  });
  if (changed) saveChats();
}

async function approveRequest(requestId, days = 330) {
  const backendApproval = await adminApiRequest(`/api/admin/requests/${requestId}`, {
    method: "PATCH",
    body: { status: "approved", days },
  }).catch(() => null);

  if (backendApproval?.request) {
    renderAdminDashboard();
    showToast("Abonnement accepte via backend.");
    return;
  }

  const request = adminStore.requests.find((item) => item.id === requestId);
  const user = adminStore.users.find((item) => item.id === request?.userId);
  if (!request || !user) return;

  request.status = "approved";
  user.premium = true;
  setSubscriptionDates(user, days);
  user.lastPremiumNotification = "";
  saveRequests();
  saveUsers();
  renderAdminDashboard();
  showToast(`Abonnement accepte pour ${user.name}.`);
}

async function rejectRequest(requestId) {
  const backendReject = await adminApiRequest(`/api/admin/requests/${requestId}`, {
    method: "PATCH",
    body: { status: "rejected" },
  }).catch(() => null);

  if (backendReject?.request) {
    renderAdminDashboard();
    showToast("Demande refusee via backend.");
    return;
  }

  const request = adminStore.requests.find((item) => item.id === requestId);
  if (!request) return;

  request.status = "rejected";
  saveRequests();
  renderAdminDashboard();
  showToast("Demande refusee.");
}

function togglePremium(userId) {
  const user = adminStore.users.find((item) => item.id === userId);
  if (!user) return;

  user.premium = !user.premium;
  if (user.premium) {
    const days = Number(prompt("Nombre de jours pour cet abonnement ?", "330")) || 330;
    setSubscriptionDates(user, days);
    user.lastPremiumNotification = "";
  } else {
    delete user.subscriptionStart;
    delete user.subscriptionEnd;
    delete user.subscriptionDays;
  }
  saveUsers();
  renderAdminDashboard();
  showToast(user.premium ? "Premium active." : "Premium retire.");
}

function setSubscriptionDates(user, days) {
  const start = new Date();
  const end = new Date(start);
  end.setDate(end.getDate() + Number(days));
  user.subscriptionStart = start.toISOString();
  user.subscriptionEnd = end.toISOString();
  user.subscriptionDays = Number(days);
}

function getRemainingSubscriptionDays(user) {
  if (!user.subscriptionEnd) return user.subscriptionDays || 0;
  return Math.max(0, Math.ceil((new Date(user.subscriptionEnd) - new Date()) / (1000 * 60 * 60 * 24)));
}

function setupPdfManagement() {
  const form = document.getElementById("pdfForm");
  if (!form) return;

  const subjectSelect = document.getElementById("pdfSubject");
  const typeSelect = document.getElementById("pdfType");
  const chapterSelect = document.getElementById("pdfChapter");

  subjectSelect.innerHTML = adminSubjects
    .map((subject) => `<option value="${subject.slug}">${subject.name}</option>`)
    .join("");

  const updateChapters = () => {
    const subject = adminSubjects.find((item) => item.slug === subjectSelect.value);
    if (typeSelect.value === "bac") {
      chapterSelect.innerHTML = generateBacYears()
        .map((year) => `<option value="${year}">Bac ${year}</option>`)
        .join("");
      return;
    }

    chapterSelect.innerHTML = subject.chapters
      .map((chapter) => `<option value="${chapter}">${chapter}</option>`)
      .join("");
  };

  subjectSelect.addEventListener("change", updateChapters);
  typeSelect.addEventListener("change", updateChapters);
  updateChapters();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const file = document.getElementById("pdfFile").files[0];
    if (!file) return;

    const subject = adminSubjects.find((item) => item.slug === subjectSelect.value);
    const pdf = {
      id: crypto.randomUUID(),
      subjectSlug: subject.slug,
      subjectName: subject.name,
      type: typeSelect.value,
      chapter: chapterSelect.value,
      title: document.getElementById("pdfTitle").value.trim(),
      fileName: file.name,
      data: await readFileAsDataURL(file),
      createdAt: new Date().toLocaleString("fr-FR"),
    };

    adminStore.documents.unshift(pdf);
    try {
      saveDocuments();
    } catch (error) {
      adminStore.documents.shift();
      showToast("PDF trop grand pour ce prototype local.");
      return;
    }

    form.reset();
    updateChapters();
    renderPdfList();
    showToast("PDF ajoute dans l'interface eleve.");
  });
}

function renderPdfList() {
  const list = document.getElementById("pdfList");
  if (!list) return;

  if (!adminStore.documents.length) {
    list.innerHTML = `<p class="muted">Aucun PDF ajoute pour le moment.</p>`;
    return;
  }

  list.innerHTML = adminStore.documents
    .map(
      (doc) => `
        <article class="pdf-item">
          <div>
            <strong>${doc.title}</strong>
            <p>${doc.subjectName} - ${labelForType(doc.type)} - ${doc.chapter}</p>
          </div>
          <div class="resource-actions">
            <a class="btn secondary" href="${doc.data}" target="_blank" rel="noopener">Voir</a>
            <a class="btn primary" href="${doc.data}" download="${getPdfFileName(doc)}">Telecharger</a>
          </div>
        </article>
      `
    )
    .join("");
}

function getPdfFileName(doc) {
  const fallbackName = `${doc.subjectName || "document"}-${labelForType(doc.type) || "pdf"}-${doc.chapter || ""}.pdf`;
  return sanitizeFileName(doc.fileName || fallbackName);
}

function sanitizeFileName(name) {
  return name
    .trim()
    .replace(/\.pdf$/i, "")
    .replace(/[^a-z0-9._-]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .concat(".pdf");
}

function labelForType(type) {
  return {
    resume: "Resume",
    exercice: "Exercice corrige",
    bac: "Bac precedent",
  }[type];
}

function generateBacYears() {
  const years = [];
  for (let year = new Date().getFullYear(); year >= 2013; year -= 1) {
    years.push(year);
  }
  return years;
}

function setupAdminLogout() {
  const button = document.getElementById("adminLogoutButton");
  if (!button) return;

  button.addEventListener("click", () => {
    if (isFirebaseReady()) firebaseServices.auth.signOut();
    localStorage.removeItem("ega_admin_session");
    window.location.href = "admin-login.html";
  });
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function saveUsers() {
  localStorage.setItem("ega_users", JSON.stringify(adminStore.users));
}

function saveRequests() {
  localStorage.setItem("ega_requests", JSON.stringify(adminStore.requests));
}

function saveDocuments() {
  localStorage.setItem("ega_documents", JSON.stringify(adminStore.documents));
}

function saveChats() {
  localStorage.setItem("ega_chats", JSON.stringify(adminStore.chats));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}
