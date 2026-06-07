const D17_PHONE_NUMBER = "+216 24499751";
const ECOGESTION_EMAIL = "ecogestionacademytn@gmail.com";
const PASSWORD_RESET_EMAIL_CONFIG = {
  publicKey: "5aOa0-s-jxVbE7qWY",
  serviceId: "Gestion26",
  templateId: "template_osr6gic",
};
const API_TOKEN_KEY = "ega_api_token";

const tunisianRegions = [
  "Ariana",
  "Beja",
  "Ben Arous",
  "Bizerte",
  "Gabes",
  "Gafsa",
  "Jendouba",
  "Kairouan",
  "Kasserine",
  "Kebili",
  "Le Kef",
  "Mahdia",
  "La Manouba",
  "Medenine",
  "Monastir",
  "Nabeul",
  "Sfax",
  "Sidi Bouzid",
  "Siliana",
  "Sousse",
  "Tataouine",
  "Tozeur",
  "Tunis",
  "Zaghouan",
];

const subjects = [
  {
    slug: "mathematique",
    name: "Mathématiques",
    group: "Matiere principale",
    description: "Suites, fonctions, logarithmes, exponentielles, intégrales, probabilités, statistiques, matrices et graphes.",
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
    group: "Matiere principale",
    description: "Entreprise, approvisionnement, production, commercial, ressources humaines et finance.",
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
    group: "Matiere principale",
    description: "Consommateur, producteur, croissance, développement durable, déséquilibres macroéconomiques et rôle de l'État.",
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
    group: "Matiere principale",
    description: "مجال عالمي مترابط ومتفاوت، الأقطاب المتحكمة في المجال العالمي، والجنوب.",
    chapters: [
      "المحور الأول: مجال عالمي مترابط و متفاوت",
      "المحور الثاني: الأقطاب المتحكمة في المجال العالمي",
      "المحور الثالث: الجنوب (البرازيل)",
    ],
  },
  {
    slug: "histoire",
    name: "التاريخ",
    group: "Autre matiere",
    description: "العالم المعاصر من 1914 إلى 1945 والعالم المعاصر بعد 1945.",
    chapters: [
      "المحور الأول: العالم المعاصر من 1914 إلى 1945",
      "المحور الثاني: العالم المعاصر بعد 1945",
    ],
  },
  {
    slug: "arabe",
    name: "العربية",
    group: "Autre matiere",
    description: "شواغل الفكر العربي الحديث والمعاصر، الفن والأدب، وقضايا الراهن.",
    chapters: [
      "المحور الأول: من شواغل الفكر العربي الحديث والمعاصر",
      "المحور الثاني: في الفن والأدب",
      "المحور الثالث: من قضايا الراهن",
    ],
  },
  {
    slug: "francais",
    name: "Français",
    group: "Autre matiere",
    description: "Souvenirs, histoires d'amour, liberté, guerre et paix.",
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
    group: "Autre matiere",
    description: "Education, technology, cyber-crime, ecology, environment and global issues.",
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
    group: "Autre matiere",
    description: "L'humain, l'État, la citoyenneté, la connaissance et les valeurs.",
    chapters: [
      "المحور الأول: الإنساني بين الكثرة والوحدة",
      "المحور الثاني: الدولة والمواطنة",
      "المحور الثالث: في المعرفة والقيم",
    ],
  },
  {
    slug: "informatique",
    name: "Informatique",
    group: "Autre matiere",
    description: "Algorithmique, bases de donnees, tableur et exercices corriges.",
    chapters: ["Algorithmique", "Structures de donnees", "Bases de donnees", "Tableur", "Web", "Applications"],
  },
  {
    slug: "option",
    name: "Option",
    group: "Autre matiere",
    description: "Contenu adaptable selon l'option choisie par l'eleve.",
    chapters: ["Chapitre 1", "Chapitre 2", "Chapitre 3", "Chapitre 4", "Chapitre 5", "Chapitre 6"],
  },
];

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
  id: "admin-user",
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
  documents: JSON.parse(localStorage.getItem("ega_documents") || "[]"),
  chats: JSON.parse(localStorage.getItem("ega_chats") || "[]"),
  passwordResets: JSON.parse(localStorage.getItem("ega_password_resets") || "[]"),
};

if (!store.users.some((user) => user.email === defaultAdmin.email)) {
  store.users.push(defaultAdmin);
  saveUsers();
}

normalizePublicSession();
expireSubscriptions();
notifyPremiumActivation();
renderAccountActions();
setupLoginForm();
setupForgotPasswordForms();
setupSignupForm();
setupProofForm();
setupStudentHelpChat();
setupProfilePage();
setupFilters();
protectAuthPages();
protectAdminNavigation();
renderSubjects();
renderSubjectPage();
renderDocumentsPage();
renderResources("all");
renderAdminRequests();
renderD17Number();
renderStudentHelpChat();
renderProfilePage();

function setupLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const backendLogin = await signInWithBackend(email, password).catch((error) => ({ error }));
    const user =
      backendLogin?.user ||
      (backendLogin?.error && isBackendHost()
        ? null
        : isFirebaseReady()
        ? await signInWithFirebase(email, password).catch((error) => {
          showToast(getFirebaseAuthMessage(error));
          return null;
        })
        : store.users.find((item) => item.email === email && item.password === password));

    if (!user) {
      showToast(backendLogin?.error?.message || "Email ou mot de passe incorrect.");
      return;
    }

    if (user.role === "admin") {
      showToast("Utilise le portail admin separe.");
      window.location.href = "admin/admin-login.html";
      return;
    }

    store.currentUserId = user.id;
    saveSession();
    showToast(`Connecte en tant que ${user.name}.`);
    window.location.href = "library.html";
  });
}

function setupForgotPasswordForms() {
  const loginForm = document.getElementById("loginForm");
  const forgotForm = document.getElementById("forgotPasswordForm");
  const resetForm = document.getElementById("resetPasswordForm");
  if (!loginForm || !forgotForm || !resetForm) return;

  const forgotStatus = document.getElementById("forgotPasswordStatus");
  const resetStatus = document.getElementById("resetPasswordStatus");
  const showLogin = () => showAuthRecoveryStep(loginForm, forgotForm, resetForm, "login");
  const showForgot = () => showAuthRecoveryStep(loginForm, forgotForm, resetForm, "forgot");
  const showReset = () => showAuthRecoveryStep(loginForm, forgotForm, resetForm, "reset");

  document.getElementById("showForgotPasswordButton")?.addEventListener("click", showForgot);
  document.getElementById("backToLoginButton")?.addEventListener("click", showLogin);
  document.getElementById("backToForgotButton")?.addEventListener("click", showForgot);

  forgotForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("forgotEmail").value.trim().toLowerCase();
    const user = store.users.find((item) => item.email === email && item.role !== "admin");

    if (!user) {
      const backendReset = await requestBackendPasswordReset(email).catch((error) => {
        forgotStatus.textContent = error.message;
        return null;
      });

      if (backendReset?.reset) {
        document.getElementById("resetEmail").value = email;
        document.getElementById("resetCode").value = "";
        resetStatus.textContent =
          backendReset.reset.status === "email-sent"
            ? `Un code a ete envoye a ${email}.`
            : `Email non envoye: ${backendReset.reset.emailError || "voir dashboard admin"}.`;
        showReset();
        return;
      }

      return;
    }

    const code = generateVerificationCode();
    const resetRequest = {
      id: crypto.randomUUID(),
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      fromEmail: ECOGESTION_EMAIL,
      code,
      status: "pending-email",
      used: false,
      createdAt: new Date().toLocaleString("fr-FR"),
    };

    try {
      await sendPasswordResetEmail(user, code);
      resetRequest.status = "email-sent";
      resetRequest.emailSentAt = new Date().toLocaleString("fr-FR");
    } catch (error) {
      resetRequest.status = "email-not-configured";
      resetRequest.emailError = error.message;
    }

    store.passwordResets.unshift(resetRequest);
    savePasswordResets();
    savePasswordResetToFirebase(resetRequest);

    document.getElementById("resetEmail").value = user.email;
    document.getElementById("resetCode").value = "";
    forgotStatus.textContent = getPasswordResetEmailStatus(resetRequest);
    resetStatus.textContent =
      resetRequest.status === "email-sent"
        ? `Un code a ete envoye a ${user.email} depuis ${ECOGESTION_EMAIL}.`
        : `Email non envoye: ${resetRequest.emailError}. L'admin voit le code dans son dashboard.`;
    showReset();
    showToast(resetRequest.status === "email-sent" ? "Code envoye par email." : "Demande envoyee a l'admin.");
  });

  resetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("resetEmail").value.trim().toLowerCase();
    const code = document.getElementById("resetCode").value.trim();
    const password = document.getElementById("resetPassword").value;
    confirmBackendPasswordReset(email, code, password)
      .then(() => {
        resetForm.reset();
        resetStatus.textContent = "Mot de passe change. Tu peux maintenant te connecter.";
        showToast("Mot de passe mis a jour.");
        showLogin();
      })
      .catch(() => {
        confirmLocalPasswordReset(email, code, password, resetForm, resetStatus, showLogin);
      });
  });
}

function confirmLocalPasswordReset(email, code, password, resetForm, resetStatus, showLogin) {
    const user = store.users.find((item) => item.email === email && item.role !== "admin");
    const request = store.passwordResets.find(
      (item) => item.userEmail === email && item.code === code && !item.used
    );

    if (!user || !request) {
      resetStatus.textContent = "Code incorrect ou deja utilise.";
      return;
    }

    user.password = password;
    request.used = true;
    request.status = "used";
    request.usedAt = new Date().toLocaleString("fr-FR");
    saveUsers();
    savePasswordResets();
    resetForm.reset();
    resetStatus.textContent = "Mot de passe change. Tu peux maintenant te connecter.";
    showToast("Mot de passe mis a jour.");
    showLogin();
}

function showAuthRecoveryStep(loginForm, forgotForm, resetForm, step) {
  loginForm.classList.toggle("hidden", step !== "login");
  forgotForm.classList.toggle("hidden", step !== "forgot");
  resetForm.classList.toggle("hidden", step !== "reset");
}

function generateVerificationCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function createBackendStudent(profile) {
  const response = await apiRequest("/api/auth/signup", {
    method: "POST",
    body: profile,
  });
  localStorage.setItem(API_TOKEN_KEY, response.token);
  return response.user;
}

async function signInWithBackend(email, password) {
  const response = await apiRequest("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
  localStorage.setItem(API_TOKEN_KEY, response.token);
  upsertLocalUser(response.user);
  saveUsers();
  return response.user;
}

function isBackendHost() {
  return location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.hostname.endsWith(".onrender.com");
}

async function requestBackendPasswordReset(email) {
  return apiRequest("/api/password-reset/request", {
    method: "POST",
    body: { email },
  });
}

async function confirmBackendPasswordReset(email, code, password) {
  return apiRequest("/api/password-reset/confirm", {
    method: "POST",
    body: { email, code, password },
  });
}

async function apiRequest(path, { method = "GET", body, token = localStorage.getItem(API_TOKEN_KEY) } = {}) {
  const response = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Erreur backend.");
  }
  return data;
}

async function createFirebaseStudent({ name, email, password, region, gender, profilePhoto }) {
  const credential = await firebaseServices.auth.createUserWithEmailAndPassword(email, password);
  const user = {
    id: credential.user.uid,
    name,
    email,
    region,
    gender,
    profilePhoto,
    role: "student",
    premium: false,
    createdAt: new Date().toISOString(),
  };

  await firebaseServices.db.collection("users").doc(user.id).set(user, { merge: true });
  return user;
}

async function signInWithFirebase(email, password) {
  const credential = await firebaseServices.auth.signInWithEmailAndPassword(email, password);
  const snapshot = await firebaseServices.db.collection("users").doc(credential.user.uid).get();
  const user = snapshot.exists
    ? { id: credential.user.uid, ...snapshot.data() }
    : {
        id: credential.user.uid,
        name: credential.user.displayName || email.split("@")[0],
        email,
        role: "student",
        premium: false,
      };

  upsertLocalUser(user);
  saveUsers();
  return user;
}

function upsertLocalUser(user) {
  const index = store.users.findIndex((item) => item.id === user.id || item.email === user.email);
  if (index >= 0) {
    store.users[index] = { ...store.users[index], ...user };
  } else {
    store.users.push(user);
  }
}

function getFirebaseAuthMessage(error) {
  return {
    "auth/email-already-in-use": "Un compte existe deja avec cet email.",
    "auth/invalid-email": "Email invalide.",
    "auth/invalid-credential": "Email ou mot de passe incorrect.",
    "auth/user-not-found": "Aucun compte trouve avec cet email.",
    "auth/wrong-password": "Mot de passe incorrect.",
    "auth/weak-password": "Mot de passe trop faible.",
  }[error?.code] || `Erreur Firebase: ${error?.message || "operation impossible"}`;
}

async function sendPasswordResetEmail(user, code) {
  if (!isPasswordResetEmailConfigured()) {
    throw new Error("EmailJS n'est pas configure.");
  }

  const templateParams = buildPasswordResetEmailParams(user, code);

  if (window.emailjs?.send) {
    window.emailjs.init({ publicKey: PASSWORD_RESET_EMAIL_CONFIG.publicKey });
    return window.emailjs.send(
      PASSWORD_RESET_EMAIL_CONFIG.serviceId,
      PASSWORD_RESET_EMAIL_CONFIG.templateId,
      templateParams
    );
  }

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      service_id: PASSWORD_RESET_EMAIL_CONFIG.serviceId,
      template_id: PASSWORD_RESET_EMAIL_CONFIG.templateId,
      user_id: PASSWORD_RESET_EMAIL_CONFIG.publicKey,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`EmailJS ${response.status}: ${errorText || "envoi refuse"}`);
  }
}

function buildPasswordResetEmailParams(user, code) {
  const subject = `Code de verification EcoGestion Academy - ${code}`;
  const message = `Voici votre code de verification EcoGestion Academy: ${code}. Utilisez ce code pour choisir un nouveau mot de passe.`;

  return {
    from_name: "EcoGestion Academy",
    from_email: ECOGESTION_EMAIL,
    reply_to: ECOGESTION_EMAIL,
    to_name: user.name,
    to_email: user.email,
    to: user.email,
    email: user.email,
    user_email: user.email,
    recipient_email: user.email,
    recipient: user.email,
    name: user.name,
    user_name: user.name,
    subject,
    verification_code: code,
    verificationCode: code,
    reset_code: code,
    resetCode: code,
    passcode: code,
    otp: code,
    code,
    message,
    content: message,
    body: message,
  };
}

function isPasswordResetEmailConfigured() {
  return Boolean(
    PASSWORD_RESET_EMAIL_CONFIG.publicKey &&
      PASSWORD_RESET_EMAIL_CONFIG.serviceId &&
      PASSWORD_RESET_EMAIL_CONFIG.templateId
  );
}

function getPasswordResetEmailStatus(request) {
  if (request.status === "email-sent") {
    return `Code envoye a ${request.userEmail} depuis ${ECOGESTION_EMAIL}.`;
  }

  return `Demande creee pour l'admin. Pour envoyer automatiquement depuis ${ECOGESTION_EMAIL}, configure EmailJS dans pages.js.`;
}

function setupSignupForm() {
  const form = document.getElementById("signupForm");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    createStudentAccount(event.target);
  });
}

async function createStudentAccount(form) {
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const password = document.getElementById("signupPassword").value;
    const region = document.getElementById("signupRegion")?.value || "";
    const gender = document.getElementById("signupGender")?.value || "";
    const photoFile = document.getElementById("signupPhoto")?.files[0];

    if (!isFirebaseReady() && store.users.some((user) => user.email === email)) {
      showToast("Un compte existe deja avec cet email.");
      return;
    }

    const profilePhoto = photoFile ? await compressProfilePhoto(photoFile) : "";

    const user =
      (await createBackendStudent({ name, email, password, region, gender, profilePhoto }).catch(() => null)) ||
      (isFirebaseReady()
        ? await createFirebaseStudent({ name, email, password, region, gender, profilePhoto }).catch((error) => {
          showToast(getFirebaseAuthMessage(error));
          return null;
        })
        : {
          id: crypto.randomUUID(),
          name,
          email,
          password,
          region,
          gender,
          profilePhoto,
          role: "student",
          premium: false,
        });

    if (!user) return;

    upsertLocalUser(user);
    store.currentUserId = user.id;
    saveUsers();
    saveSession();
    window.location.href = "subscribe.html";
}

function setupProofForm() {
  const form = document.getElementById("proofForm");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      showToast("Connecte-toi d'abord pour envoyer une demande premium.");
      window.location.href = "login.html";
      return;
    }

    const file = document.getElementById("proofFile").files[0];
    if (!file) {
      showToast("Ajoute une capture d'ecran du paiement D17.");
      return;
    }

    const image = await compressImage(file);
    const backendRequest = await apiRequest("/api/premium-requests", {
      method: "POST",
      body: {
        message: document.getElementById("proofMessage").value.trim(),
        image,
      },
    }).catch(() => null);

    if (backendRequest?.request) {
      form.reset();
      document.getElementById("proofStatus").textContent =
        "Demande envoyee au backend. L'admin la verra dans son dashboard.";
      showToast("Capture recue par le backend.");
      return;
    }

    const request = {
      id: crypto.randomUUID(),
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      message: document.getElementById("proofMessage").value.trim(),
      image,
      status: "pending",
      notifiedEmail: "karastawassef24@gmail.com",
      createdAt: new Date().toLocaleString("fr-FR"),
    };

    store.requests.unshift(request);
    try {
      saveRequests();
    } catch (error) {
      store.requests.shift();
      showToast("La capture est trop grande. Essaie une image plus petite.");
      return;
    }
    form.reset();
    document.getElementById("proofStatus").textContent =
      "Demande envoyee. L'admin recevra la notification dans son interface et verifiera le paiement D17.";
    showToast("Capture recue. Notification ajoutee pour l'admin.");
  });
}

function setupStudentHelpChat() {
  const form = document.getElementById("studentChatForm");
  if (!form) return;

  document.querySelectorAll("[data-question]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("studentChatText").value = button.dataset.question;
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      showToast("Connecte-toi pour envoyer un message a l'admin.");
      window.location.href = "login.html";
      return;
    }

    const text = document.getElementById("studentChatText").value.trim();
    const file = document.getElementById("studentChatFile").files[0];
    if (!text && !file) {
      showToast("Ecris un message ou ajoute un document.");
      return;
    }

    const attachment = file
      ? {
          name: file.name,
          type: file.type || "application/octet-stream",
          data: await readFileAsDataURL(file),
        }
      : null;

    store.chats.push({
      id: crypto.randomUUID(),
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      from: "student",
      text,
      attachment,
      createdAt: new Date().toLocaleString("fr-FR"),
      readByAdmin: false,
    });

    try {
      saveChats();
    } catch (error) {
      store.chats.pop();
      showToast("Document trop grand pour ce prototype local.");
      return;
    }

    form.reset();
    renderStudentHelpChat();
    showToast("Message envoye a l'admin.");
  });
}

function setupProfilePage() {
  const form = document.getElementById("profileForm");
  if (!form) return;

  const user = getCurrentUser();
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const regionSelect = document.getElementById("profileRegion");
  regionSelect.innerHTML = tunisianRegions.map((region) => `<option>${region}</option>`).join("");

  document.getElementById("profileName").value = user.name || "";
  regionSelect.value = user.region || "Tunis";
  document.getElementById("profileGender").value = user.gender || "Homme";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const photoFile = document.getElementById("profilePhoto").files[0];

    user.name = document.getElementById("profileName").value.trim();
    user.region = document.getElementById("profileRegion").value;
    user.gender = document.getElementById("profileGender").value;
    if (photoFile) {
      user.profilePhoto = await compressProfilePhoto(photoFile);
    }

    saveUsers();
    renderProfilePage();
    renderAccountActions();
    showToast("Profil mis a jour.");
  });
}

function renderProfilePage() {
  const summary = document.getElementById("profileSummary");
  if (!summary) return;

  const user = getCurrentUser();
  if (!user) return;

  const remainingDays = user.premium && user.subscriptionEnd ? getRemainingSubscriptionDays(user) : 0;
  summary.innerHTML = `
    <div class="profile-photo-large">
      ${user.profilePhoto ? `<img src="${user.profilePhoto}" alt="Photo de ${user.name}" />` : `<span>${user.name?.charAt(0)?.toUpperCase() || "E"}</span>`}
    </div>
    <h3>${user.name}</h3>
    <p>${user.email}</p>
    <div class="profile-info-grid">
      <div><strong>Region</strong><span>${user.region || "Non definie"}</span></div>
      <div><strong>Genre</strong><span>${user.gender || "Non defini"}</span></div>
      <div><strong>Abonnement</strong><span>${user.premium ? "Premium" : "Gratuit"}</span></div>
      <div><strong>Jours restants</strong><span>${user.premium ? remainingDays : 0}</span></div>
    </div>
  `;
}

function renderStudentHelpChat() {
  const box = document.getElementById("studentChatMessages");
  if (!box) return;

  const user = getCurrentUser();
  if (!user) {
    box.innerHTML = `<div class="chat-empty">Connecte-toi pour discuter avec l'admin.</div>`;
    return;
  }

  const messages = store.chats.filter((message) => message.userId === user.id);
  if (!messages.length) {
    box.innerHTML = `<div class="chat-empty">Aucun message pour le moment. L'admin verra tes messages ici.</div>`;
    return;
  }

  box.innerHTML = messages
    .map(
      (message) => `
        <article class="chat-message ${message.from === "admin" ? "admin-message" : "student-message"}">
          <strong>${message.from === "admin" ? "Admin" : "Moi"}</strong>
          <p>${message.text || "Document envoye."}</p>
          ${renderChatAttachment(message.attachment)}
          <small>${message.createdAt}</small>
        </article>
      `
    )
    .join("");
  box.scrollTop = box.scrollHeight;
}

function renderChatAttachment(attachment) {
  if (!attachment) return "";
  return `<a class="chat-attachment" href="${attachment.data}" target="_blank" rel="noopener">${attachment.name}</a>`;
}

function setupFilters() {
  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderResources(button.dataset.filter);
    });
  });
}

function renderD17Number() {
  const number = document.getElementById("d17Number");
  if (number) number.textContent = D17_PHONE_NUMBER;
}

function renderSubjects() {
  const grid = document.getElementById("subjectGrid");
  if (!grid) return;

  const user = getCurrentUser();
  const status = document.getElementById("libraryStatus");
  if (status) {
    status.textContent = user?.premium
      ? "Choisis une matiere pour acceder aux resumes, exercices et anciens bacs."
      : "Choisis une matiere. Le contenu premium reste verrouille jusqu'a validation du paiement D17.";
  }

  grid.innerHTML = subjects
    .map(
      (subject) => `
        <a class="subject-card" href="subject.html?matiere=${subject.slug}">
          <span class="tag">${subject.group}</span>
          <strong>${subject.name}</strong>
          <p>${subject.description}</p>
          <div class="download">Ouvrir la matiere</div>
        </a>
      `
    )
    .join("");
}

function renderSubjectPage() {
  const wrapper = document.getElementById("subjectSections");
  if (!wrapper) return;

  const params = new URLSearchParams(window.location.search);
  const subject = subjects.find((item) => item.slug === params.get("matiere")) || subjects[0];
  const user = getCurrentUser();
  const canAccessPremium = Boolean(user?.premium);
  const subjectDocuments = store.documents.filter((doc) => doc.subjectSlug === subject.slug);

  document.title = `${subject.name} - EcoGestion Academy`;
  document.getElementById("subjectType").textContent = subject.group;
  document.getElementById("subjectTitle").textContent = subject.name;
  document.getElementById("subjectIntro").textContent = canAccessPremium
    ? "Ton acces premium est actif. Tu peux organiser ici les contenus de cette matiere."
    : "Cette page montre l'organisation du contenu. Les documents complets sont premium.";

  wrapper.innerHTML = `
    ${renderSubjectSection({
      title: "Resumes",
      tag: "Tous les chapitres",
      description: `Resumes courts et methodiques pour chaque chapitre de ${subject.name}.`,
      items: subject.chapters.map((chapter, index) => ({
        text: `Resume du chapitre: ${chapter}`,
        free: index === 0,
        docUrl: buildDocumentsUrl(subject.slug, "resume", chapter),
        docs: subjectDocuments.filter((doc) => doc.type === "resume" && doc.chapter === chapter),
      })),
      canAccessPremium,
    })}
    ${renderSubjectSection({
      title: "Exercices",
      tag: "Minimum 10 series",
      description: `Series et exercices corriges pour chaque chapitre de ${subject.name}.`,
      items: subject.chapters.map((chapter, index) => ({
        text: index === 0 ? `${chapter}: serie gratuite + correction` : `${chapter}: 10 series + correction`,
        free: index === 0,
        docUrl: buildDocumentsUrl(subject.slug, "exercice", chapter),
        docs: subjectDocuments.filter((doc) => doc.type === "exercice" && doc.chapter === chapter),
      })),
      canAccessPremium,
    })}
    ${renderSubjectSection({
      title: "Bacs precedents",
      tag: "Depuis 2013",
      description: `Anciens bacs de ${subject.name} avec correction depuis 2013.`,
      items: generateBacYears().map((year) => ({
        text: `Bac ${year} + correction`,
        free: false,
        docUrl: buildDocumentsUrl(subject.slug, "bac", String(year)),
        docs: subjectDocuments.filter((doc) => doc.type === "bac" && doc.chapter === String(year)),
      })),
      canAccessPremium,
      listClass: "bac-list",
    })}
  `;
  setupTrialButtons(subject.name);
}

function renderSubjectSection({ title, tag, description, items, canAccessPremium, listClass = "chapter-list" }) {
  const hasLockedItems = items.some((item) => !item.free) && !canAccessPremium;

  return `
    <article class="subject-section-card ${hasLockedItems ? "locked" : ""}">
      <span class="tag">${tag}</span>
      <h3>${title}</h3>
      <p class="muted">${description}</p>
      ${
        hasLockedItems
          ? `<div class="lock">Premier chapitre en essai gratuit. Le reste est premium.</div>`
          : `<div class="download">Contenu disponible</div>`
      }
      <ul class="${listClass}">
        ${items
          .map((item) => {
            const isOpen = canAccessPremium || item.free;
            return `
              <li class="${isOpen ? "free-item" : "premium-item"}">
                <button
                  type="button"
                  ${isOpen ? "" : "disabled"}
                  data-trial="${item.free ? "true" : "false"}"
                  data-title="${item.text}"
                  data-section="${title}"
                  data-doc-url="${item.docUrl || ""}"
                >
                  <span>${item.text}</span>
                  <small>${item.free ? "Essai gratuit" : isOpen ? "Premium actif" : "Premium"}</small>
                </button>
              </li>
            `;
          })
          .join("")}
      </ul>
    </article>
  `;
}

function buildDocumentsUrl(subjectSlug, type, chapter) {
  return `documents.html?matiere=${encodeURIComponent(subjectSlug)}&type=${encodeURIComponent(type)}&chapitre=${encodeURIComponent(chapter)}`;
}

function renderStudentDocs(docs, isOpen) {
  if (!docs.length) return "";

  return `
    <div class="student-docs">
      ${docs
        .map((doc) =>
          isOpen
            ? `<a href="pdf-viewer.html?doc=${doc.id}">${doc.title}</a><a href="${doc.data}" download="${getPdfFileName(doc)}">Telecharger</a>`
            : `<span>${doc.title} - premium</span>`
        )
        .join("")}
    </div>
  `;
}

function setupTrialButtons(subjectName) {
  document.querySelectorAll("[data-doc-url]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.docUrl) {
        window.location.href = button.dataset.docUrl;
        return;
      }

      openTrialPreview({
        subjectName,
        section: button.dataset.section,
        title: button.dataset.title,
      });
    });
  });
}

function renderDocumentsPage() {
  const grid = document.getElementById("documentPageGrid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const subjectSlug = params.get("matiere");
  const type = params.get("type");
  const chapter = params.get("chapitre");
  const subject = subjects.find((item) => item.slug === subjectSlug);
  const user = getCurrentUser();

  if (!subject || !type || !chapter) {
    grid.innerHTML = `<article class="resource-card"><h3>Documents introuvables</h3><p>Retourne a la bibliotheque et choisis une matiere.</p></article>`;
    return;
  }

  const canAccessPremium = Boolean(user?.premium);
  const isFreeTrial = type !== "bac" && subject.chapters[0] === chapter;
  const isOpen = canAccessPremium || isFreeTrial;
  const docs = store.documents.filter(
    (doc) => doc.subjectSlug === subjectSlug && doc.type === type && doc.chapter === chapter
  );

  document.getElementById("documentsType").textContent = labelForType(type);
  document.getElementById("documentsTitle").textContent = `${subject.name} - ${chapter}`;
  document.getElementById("documentsIntro").textContent = isOpen
    ? "Voici les PDF disponibles pour cette partie."
    : "Ce contenu est premium. Envoie la preuve D17 pour debloquer les PDF.";

  if (!isOpen) {
    grid.innerHTML = `
      <article class="resource-card locked">
        <h3>Contenu premium verrouille</h3>
        <p>Cette partie est reservee aux abonnes premium.</p>
        <a class="btn primary" href="subscribe.html">S'abonner avec D17</a>
      </article>
    `;
    return;
  }

  if (!docs.length) {
    grid.innerHTML = `
      <article class="resource-card">
        <h3>Aucun PDF ajoute</h3>
        <p>L'admin n'a pas encore ajoute de PDF pour cette partie.</p>
      </article>
    `;
    return;
  }

  grid.innerHTML = docs
    .map(
      (doc) => `
        <article class="resource-card">
          <span class="tag">${labelForType(doc.type)}</span>
          <h3>${doc.title}</h3>
          <p>${doc.subjectName} - ${doc.chapter}</p>
          <div class="resource-actions">
            <a class="btn primary" href="pdf-viewer.html?doc=${doc.id}">Ouvrir le PDF</a>
            <a class="btn secondary" href="${doc.data}" download="${getPdfFileName(doc)}">Telecharger</a>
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

function openTrialPreview({ subjectName, section, title }) {
  let preview = document.getElementById("trialPreview");
  if (!preview) {
    preview = document.createElement("section");
    preview.id = "trialPreview";
    preview.className = "trial-preview";
    document.querySelector("main").appendChild(preview);
  }

  const isExercise = section === "Exercices";
  preview.innerHTML = `
    <div class="trial-preview-inner">
      <span class="tag">Essai gratuit</span>
      <h3>${title}</h3>
      <p>
        ${isExercise
          ? `Exemple gratuit pour ${subjectName}: une serie d'entrainement du premier chapitre avec correction simplifiee.`
          : `Exemple gratuit pour ${subjectName}: resume clair du premier chapitre avec les definitions et idees essentielles.`}
      </p>
      <ul class="chapter-list">
        <li><button type="button"><span>Objectif du chapitre</span><small>Gratuit</small></button></li>
        <li><button type="button"><span>Methode a retenir</span><small>Gratuit</small></button></li>
        <li><button type="button"><span>${isExercise ? "Correction guidee" : "Points importants"}</span><small>Gratuit</small></button></li>
      </ul>
      <a class="btn primary" href="subscribe.html">Debloquer tout le contenu</a>
    </div>
  `;

  preview.scrollIntoView({ behavior: "smooth", block: "start" });
}

function generateBacYears() {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let year = currentYear; year >= 2013; year -= 1) {
    years.push(year);
  }
  return years;
}

function renderAccountActions() {
  const actions = document.getElementById("accountActions");
  const user = getCurrentUser();
  updatePublicNavigation(user);
  if (!actions) return;

  protectAdminNavigation();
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
    window.location.href = "index.html";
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

function protectAuthPages() {
  const user = getCurrentUser();
  const isAuthPage = Boolean(document.getElementById("loginForm") || document.getElementById("signupForm"));
  if (user && isAuthPage) {
    window.location.href = "library.html";
  }
}

function normalizePublicSession() {
  const user = getCurrentUser();
  if (user?.role === "admin") {
    store.currentUserId = "";
    saveSession();
  }
}

function protectAdminNavigation() {
  const user = getCurrentUser();
  document.querySelectorAll('a[href="admin.html"]').forEach((link) => {
    if (user?.role !== "admin") {
      link.remove();
    }
  });
}

function updateAdminNotificationBadges() {
  const user = getCurrentUser();
  if (user?.role !== "admin") return;

  const pendingCount = store.requests.filter((request) => request.status === "pending").length;
  document.querySelectorAll('a[href="admin.html"]').forEach((link) => {
    link.innerHTML = pendingCount > 0 ? `Admin <span class="nav-badge">${pendingCount}</span>` : "Admin";
  });
}

function renderResources(filter = "all") {
  const grid = document.getElementById("resourceGrid");
  if (!grid) return;

  const user = getCurrentUser();
  const canAccessPremium = Boolean(user?.premium);
  const status = document.getElementById("libraryStatus");
  const visibleResources = filter === "all" ? resources : resources.filter((item) => item.type === filter);

  if (status) {
    status.textContent = canAccessPremium
      ? "Ton abonnement premium est actif. Tout le contenu est debloque."
      : "Les contenus premium sont verrouilles jusqu'a validation du paiement D17.";
  }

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
  if (!grid) return;

  const user = getCurrentUser();
  if (!user || user.role !== "admin") {
    window.location.replace(user ? "library.html" : "login.html");
    return;
  }

  const pendingCount = store.requests.filter((request) => request.status === "pending").length;
  const title = document.querySelector(".page-title h2");
  const intro = document.querySelector(".page-title p:last-child");
  if (title) title.textContent = `Notifications D17 (${pendingCount})`;
  if (intro) {
    intro.textContent =
      pendingCount > 0
        ? "Tu as des demandes premium en attente. Verifie chaque capture puis accepte ou refuse."
        : "Aucune demande premium en attente pour le moment.";
  }

  if (!store.requests.length) {
    grid.innerHTML = `
      <article class="request-card">
        <h3>Aucune demande</h3>
        <p>Les captures D17 envoyees par les eleves apparaitront ici.</p>
        <p class="muted">Important: utilise toujours la meme adresse pour tester. Si l'eleve envoie depuis Live Server, ouvre aussi l'admin avec Live Server. Si l'eleve envoie depuis file://, ouvre aussi l'admin depuis file://.</p>
      </article>
    `;
    return;
  }

  grid.innerHTML = store.requests
    .map(
      (request) => `
        <article class="request-card">
          <span class="tag">${request.status === "approved" ? "Valide" : request.status === "rejected" ? "Refuse" : "En attente"}</span>
          <h3>Notification abonnement</h3>
          <p><strong>Eleve:</strong> ${request.userName}</p>
          <p>${request.userEmail}</p>
          <p><strong>Email admin notifie:</strong> ${request.notifiedEmail || "karastawassef24@gmail.com"}</p>
          <p>${request.message || "Aucun message ajoute."}</p>
          <p class="muted">${request.createdAt}</p>
          <img class="proof-preview" src="${request.image}" alt="Capture D17 de ${request.userName}" />
          <div class="request-actions">
            <button class="approve" type="button" data-approve="${request.id}">Accepter</button>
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
  renderAdminRequests();
  renderAccountActions();
  updateAdminNotificationBadges();
  showToast(`Acces premium active pour ${user.name}.`);
}

function rejectRequest(requestId) {
  const request = store.requests.find((item) => item.id === requestId);
  if (!request) return;

  request.status = "rejected";
  saveRequests();
  renderAdminRequests();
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

function saveUsers() {
  localStorage.setItem("ega_users", JSON.stringify(store.users));
}

function saveSession() {
  localStorage.setItem("ega_current_user", store.currentUserId || "");
}

function saveRequests() {
  localStorage.setItem("ega_requests", JSON.stringify(store.requests));
}

function saveChats() {
  localStorage.setItem("ega_chats", JSON.stringify(store.chats));
}

function savePasswordResets() {
  localStorage.setItem("ega_password_resets", JSON.stringify(store.passwordResets));
}

async function savePasswordResetToFirebase(resetRequest) {
  if (!isFirebaseReady()) return;

  try {
    await firebaseServices.db.collection("passwordResets").doc(resetRequest.id).set(resetRequest, { merge: true });
  } catch (error) {
    console.warn("Firebase password reset save failed", error);
  }
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxSize = 900;
        const scale = Math.min(maxSize / image.width, maxSize / image.height, 1);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.onerror = reject;
      image.src = reader.result;
    };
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
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}
