const D17_PHONE_NUMBER = "+216 24499751";

const resources = [
  {
    type: "resume",
    subject: "Economie",
    title: "Resume: croissance economique",
    description: "Notions essentielles, indicateurs, facteurs de croissance et limites.",
    premium: false,
  },
  {
    type: "resume",
    subject: "Gestion",
    title: "Resume: fonction commerciale",
    description: "Segmentation, positionnement, politique produit, prix et communication.",
    premium: true,
  },
  {
    type: "exercice",
    subject: "Comptabilite",
    title: "Exercice corrige: bilan et resultat",
    description: "Application complete avec correction et explication des etapes.",
    premium: true,
  },
  {
    type: "exercice",
    subject: "Mathematiques",
    title: "Exercice corrige: suites et probabilites",
    description: "Questions type bac avec methode de resolution.",
    premium: true,
  },
  {
    type: "bac",
    subject: "Bac Tunisie",
    title: "Bac Economie Gestion 2023 + correction",
    description: "Sujet complet avec correction structuree.",
    premium: true,
  },
  {
    type: "bac",
    subject: "Bac Tunisie",
    title: "Bac Economie Gestion 2022 + correction",
    description: "Ancien bac pour entrainement en conditions reelles.",
    premium: true,
  },
];

const defaultAdmin = {
  id: crypto.randomUUID(),
  name: "Administrateur",
  email: "admin@ecogestion.tn",
  password: "admin123",
  role: "admin",
  premium: true,
};

const store = {
  users: JSON.parse(localStorage.getItem("ega_users") || "[]"),
  currentUserId: localStorage.getItem("ega_current_user"),
  requests: JSON.parse(localStorage.getItem("ega_requests") || "[]"),
};

if (!store.users.some((user) => user.email === defaultAdmin.email)) {
  store.users.push(defaultAdmin);
  saveUsers();
}

normalizePublicSession();
expireSubscriptions();
notifyPremiumActivation();
document.getElementById("d17Number").textContent = D17_PHONE_NUMBER;

const views = {
  home: document.getElementById("homeView"),
  login: document.getElementById("loginView"),
  signup: document.getElementById("signupView"),
  library: document.getElementById("libraryView"),
  subscribe: document.getElementById("subscribeView"),
  admin: document.getElementById("adminView"),
};

document.addEventListener("click", (event) => {
  const routeLink = event.target.closest("[data-route]");
  if (!routeLink) return;
  event.preventDefault();
  navigate(routeLink.dataset.route);
});

document.getElementById("signupForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  const region = document.getElementById("signupRegion")?.value || "";
  const gender = document.getElementById("signupGender")?.value || "";
  const photoFile = document.getElementById("signupPhoto")?.files[0];

  if (store.users.some((user) => user.email === email)) {
    showToast("Un compte existe deja avec cet email.");
    return;
  }

  const profilePhoto = photoFile ? await compressProfilePhoto(photoFile) : "";

  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    password,
    region,
    gender,
    profilePhoto,
    role: "student",
    premium: false,
  };

  store.users.push(user);
  store.currentUserId = user.id;
  saveUsers();
  saveSession();
  event.target.reset();
  render();
  navigate("subscribe");
  showToast("Compte cree. Tu peux maintenant envoyer la preuve D17.");
});

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const user = store.users.find((item) => item.email === email && item.password === password);

  if (!user) {
    showToast("Email ou mot de passe incorrect.");
    return;
  }

  if (user.role === "admin") {
    showToast("Utilise le portail admin separe.");
    window.location.href = "admin/admin-login.html";
    return;
  }

  store.currentUserId = user.id;
  saveSession();
  event.target.reset();
  render();
  navigate("library");
  showToast(`Connecte en tant que ${user.name}.`);
});

document.getElementById("proofForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const user = getCurrentUser();
  if (!user) {
    showToast("Connecte-toi d'abord pour envoyer une demande premium.");
    navigate("login");
    return;
  }

  const fileInput = document.getElementById("proofFile");
  const file = fileInput.files[0];
  if (!file) {
    showToast("Ajoute une capture d'ecran du paiement D17.");
    return;
  }

  const image = await readFileAsDataURL(file);
  store.requests.unshift({
    id: crypto.randomUUID(),
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    message: document.getElementById("proofMessage").value.trim(),
    image,
    status: "pending",
    createdAt: new Date().toLocaleString("fr-FR"),
  });
  saveRequests();
  event.target.reset();
  document.getElementById("proofStatus").textContent =
    "Demande envoyee. L'admin doit verifier le paiement D17 et activer l'acces.";
  showToast("Capture recue. Ta demande est en attente.");
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderResources(button.dataset.filter);
  });
});

window.addEventListener("hashchange", () => {
  const route = location.hash.replace("#", "") || "home";
  navigate(route, false);
});

function navigate(route, updateHash = true) {
  const target = views[route] ? route : "home";
  Object.values(views).forEach((view) => view.classList.remove("active"));
  views[target].classList.add("active");
  if (updateHash) location.hash = target;
  render();
}

function render() {
  renderAccountActions();
  renderResources(document.querySelector(".filter.active")?.dataset.filter || "all");
  renderAdminRequests();
}

function renderAccountActions() {
  const user = getCurrentUser();
  const actions = document.getElementById("accountActions");
  updatePublicNavigation(user);
  protectAdminNavigation();
  renderHeroActions(user);
  updateAdminNotificationBadges();

  if (!user) {
    actions.innerHTML = `
      <a href="login.html">Connexion</a>
      <a href="signup.html">Inscription</a>
    `;
    return;
  }

  actions.innerHTML = `
    ${renderProfileAvatar(user)}
    <span class="tag">${user.premium ? "Premium" : "Gratuit"}</span>
    ${renderSubscriptionCountdown(user)}
    <button type="button" id="logoutButton">Deconnexion</button>
  `;

  document.getElementById("logoutButton").addEventListener("click", () => {
    store.currentUserId = "";
    saveSession();
    render();
    navigate("home");
    showToast("Tu es deconnecte.");
  });
}

function updatePublicNavigation(user) {
  document.querySelectorAll('.nav a[href="subscribe.html"]').forEach((link) => {
    link.classList.toggle("hidden", !user);
  });

  document.querySelectorAll('.nav a[href="profile.html"], .nav a[href="login.html"]').forEach((link) => {
    if (user) {
      link.href = "profile.html";
      link.textContent = "Profil";
    } else {
      link.href = "login.html";
      link.textContent = "Connexion";
    }
  });
}

function renderProfileAvatar(user) {
  if (user.profilePhoto) {
    return `<img class="profile-avatar" src="${user.profilePhoto}" alt="Photo de ${user.name}" />`;
  }

  return `<span class="profile-avatar profile-avatar-fallback">${user.name?.charAt(0)?.toUpperCase() || "E"}</span>`;
}

function renderSubscriptionCountdown(user) {
  if (!user?.premium || !user.subscriptionEnd) return "";

  const remainingDays = getRemainingSubscriptionDays(user);
  if (remainingDays <= 0) {
    user.premium = false;
    delete user.subscriptionStart;
    delete user.subscriptionEnd;
    delete user.subscriptionDays;
    saveUsers();
    return `<span class="tag expired">Expire</span>`;
  }

  return `<span class="tag countdown">${remainingDays} jours restants</span>`;
}

function getRemainingSubscriptionDays(user) {
  const end = new Date(user.subscriptionEnd);
  const now = new Date();
  return Math.max(0, Math.ceil((end - now) / (1000 * 60 * 60 * 24)));
}

function expireSubscriptions() {
  let changed = false;
  const now = new Date();
  store.users.forEach((user) => {
    if (user.premium && user.subscriptionEnd && new Date(user.subscriptionEnd) <= now) {
      user.premium = false;
      delete user.subscriptionStart;
      delete user.subscriptionEnd;
      delete user.subscriptionDays;
      changed = true;
    }
  });
  if (changed) saveUsers();
}

function notifyPremiumActivation() {
  const user = getCurrentUser();
  if (!user?.premium || !user.subscriptionEnd) return;

  const notificationKey = `${user.subscriptionStart || ""}-${user.subscriptionEnd}`;
  if (user.lastPremiumNotification === notificationKey) return;

  user.lastPremiumNotification = notificationKey;
  saveUsers();
  setTimeout(() => {
    showToast(`Ton abonnement premium est active: ${getRemainingSubscriptionDays(user)} jours restants.`);
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification("EcoGestion Academy", {
          body: `Ton abonnement premium est active: ${getRemainingSubscriptionDays(user)} jours restants.`,
        });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission();
      }
    }
  }, 600);
}

function protectAdminNavigation() {
  const user = getCurrentUser();
  document.querySelectorAll('a[href="admin.html"], a[href="#admin"]').forEach((link) => {
    if (user?.role !== "admin") {
      link.remove();
    }
  });
}

function updateAdminNotificationBadges() {
  const user = getCurrentUser();
  if (user?.role !== "admin") return;

  const pendingCount = store.requests.filter((request) => request.status === "pending").length;
  document.querySelectorAll('a[href="admin.html"], a[href="#admin"]').forEach((link) => {
    link.innerHTML = pendingCount > 0 ? `Admin <span class="nav-badge">${pendingCount}</span>` : "Admin";
  });
}

function renderHeroActions(user) {
  const actions = document.querySelector(".hero-actions");
  if (!actions || !user) return;

  actions.innerHTML = `
    <a class="btn primary" href="library.html">Ouvrir ma bibliotheque</a>
    <a class="btn secondary" href="subscribe.html">Premium D17</a>
  `;
}

function renderResources(filter = "all") {
  const user = getCurrentUser();
  const canAccessPremium = Boolean(user?.premium);
  const grid = document.getElementById("resourceGrid");
  const status = document.getElementById("libraryStatus");
  const visibleResources = filter === "all" ? resources : resources.filter((item) => item.type === filter);

  status.textContent = canAccessPremium
    ? "Ton abonnement premium est actif. Tout le contenu est debloque."
    : "Les contenus premium sont verrouilles jusqu'a validation du paiement D17.";

  grid.innerHTML = visibleResources
    .map((item) => {
      const locked = item.premium && !canAccessPremium;
      return `
        <article class="resource-card ${locked ? "locked" : ""}">
          <span class="tag">${labelForType(item.type)} - ${item.subject}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          ${
            locked
              ? `<div class="lock">Premium verrouille - envoyez la preuve D17.</div>`
              : `<div class="download">Contenu disponible dans le prototype</div>`
          }
        </article>
      `;
    })
    .join("");
}

function renderAdminRequests() {
  const grid = document.getElementById("adminRequests");
  const user = getCurrentUser();

  if (!user || user.role !== "admin") {
    if (grid && location.hash === "#admin") {
      window.location.replace(user ? "library.html" : "login.html");
    } else if (grid) {
      grid.innerHTML = "";
    }
    return;
  }

  const pendingCount = store.requests.filter((request) => request.status === "pending").length;
  const title = document.querySelector("#adminView .page-title h2");
  const intro = document.querySelector("#adminView .page-title p:last-child");
  if (title) title.textContent = `Notifications D17 (${pendingCount})`;
  if (intro) {
    intro.textContent =
      pendingCount > 0
        ? "Tu as des demandes premium en attente. Verifie chaque capture puis accepte ou refuse."
        : "Aucune demande premium en attente pour le moment.";
  }

  if (!store.requests.length) {
    grid.innerHTML = `<article class="request-card"><h3>Aucune demande</h3><p>Les captures D17 envoyees par les eleves apparaitront ici.</p></article>`;
    return;
  }

  grid.innerHTML = store.requests
    .map(
      (request) => `
        <article class="request-card">
          <span class="tag">${request.status === "approved" ? "Valide" : "En attente"}</span>
          <h3>${request.userName}</h3>
          <p>${request.userEmail}</p>
          <p>${request.message || "Aucun message ajoute."}</p>
          <p class="muted">${request.createdAt}</p>
          <img class="proof-preview" src="${request.image}" alt="Capture D17 de ${request.userName}" />
          <div class="request-actions">
            <button class="approve" type="button" data-approve="${request.id}">Activer premium</button>
            <button class="reject" type="button" data-reject="${request.id}">Refuser</button>
          </div>
        </article>
      `
    )
    .join("");

  grid.querySelectorAll("[data-approve]").forEach((button) => {
    button.addEventListener("click", () => approveRequest(button.dataset.approve));
  });
  grid.querySelectorAll("[data-reject]").forEach((button) => {
    button.addEventListener("click", () => rejectRequest(button.dataset.reject));
  });
}

function approveRequest(requestId) {
  const request = store.requests.find((item) => item.id === requestId);
  const user = store.users.find((item) => item.id === request?.userId);
  if (!request || !user) return;

  request.status = "approved";
  user.premium = true;
  saveRequests();
  saveUsers();
  render();
  updateAdminNotificationBadges();
  showToast(`Acces premium active pour ${user.name}.`);
}

function rejectRequest(requestId) {
  const request = store.requests.find((item) => item.id === requestId);
  if (!request) return;

  request.status = "rejected";
  saveRequests();
  render();
  updateAdminNotificationBadges();
  showToast("Demande marquee comme refusee.");
}

function labelForType(type) {
  return {
    resume: "Resume",
    exercice: "Exercice corrige",
    bac: "Bac precedent",
  }[type];
}

function getCurrentUser() {
  return store.users.find((user) => user.id === store.currentUserId);
}

function normalizePublicSession() {
  const user = getCurrentUser();
  if (user?.role === "admin") {
    store.currentUserId = "";
    saveSession();
  }
}

function saveUsers() {
  localStorage.setItem("ega_users", JSON.stringify(store.users));
}

function saveSession() {
  localStorage.setItem("ega_current_user", store.currentUserId || "");
}

function saveRequests() {
  localStorage.setItem("ega_requests", JSON.stringify(store.requests));
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function compressProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const size = 220;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d");
        const minSide = Math.min(image.width, image.height);
        const sx = (image.width - minSide) / 2;
        const sy = (image.height - minSide) / 2;
        context.drawImage(image, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.76));
      };
      image.onerror = reject;
      image.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

function animateCounters() {
  document.querySelectorAll(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    const prefix = counter.dataset.prefix || "";
    const suffix = counter.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      counter.textContent = `${prefix}${value}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

navigate(location.hash.replace("#", "") || "home", false);
animateCounters();
