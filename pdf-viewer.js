const viewerStore = {
  users: JSON.parse(localStorage.getItem("ega_users") || "[]"),
  currentUserId: localStorage.getItem("ega_current_user"),
  documents: JSON.parse(localStorage.getItem("ega_documents") || "[]"),
  alerts: JSON.parse(localStorage.getItem("ega_security_alerts") || "[]"),
};

const params = new URLSearchParams(window.location.search);
const documentId = params.get("doc");
const currentUser = viewerStore.users.find((user) => user.id === viewerStore.currentUserId);
const documentData = viewerStore.documents.find((doc) => doc.id === documentId);

expireCurrentSubscription();

if (!currentUser) {
  window.location.replace("login.html");
} else if (!documentData) {
  document.body.innerHTML = "<main class='view active'><h1>Document introuvable</h1></main>";
} else {
  renderViewer();
  setupProtection();
}

function renderViewer() {
  document.getElementById("viewerTitle").textContent = documentData.title;
  document.getElementById("viewerMeta").textContent = `${documentData.subjectName} - ${documentData.chapter}`;
  document.getElementById("pdfFrame").src = `${documentData.data}#toolbar=0&navpanes=0&scrollbar=1`;
  document.getElementById("watermark").textContent = `${currentUser.name} - ${currentUser.email}`;
  renderAccountActions();
}

function setupProtection() {
  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    reportSecurityAlert("Clic droit bloque sur un PDF");
  });

  document.addEventListener("copy", (event) => {
    event.preventDefault();
    reportSecurityAlert("Tentative de copie sur un PDF");
  });

  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const blocked =
      event.key === "PrintScreen" ||
      (event.ctrlKey && ["p", "s", "u", "c"].includes(key)) ||
      (event.metaKey && ["p", "s", "u", "c"].includes(key));

    if (!blocked) return;
    event.preventDefault();
    showSecurityOverlay();
    reportSecurityAlert(`Raccourci bloque: ${event.key}`);
  });

  window.addEventListener("beforeprint", (event) => {
    event.preventDefault();
    showSecurityOverlay();
    reportSecurityAlert("Tentative d'impression du PDF");
  });
}

function reportSecurityAlert(reason) {
  const alerts = JSON.parse(localStorage.getItem("ega_security_alerts") || "[]");
  alerts.unshift({
    id: crypto.randomUUID(),
    reason,
    userId: currentUser.id,
    userName: currentUser.name,
    userEmail: currentUser.email,
    documentTitle: documentData.title,
    subjectName: documentData.subjectName,
    createdAt: new Date().toLocaleString("fr-FR"),
    status: "new",
  });
  localStorage.setItem("ega_security_alerts", JSON.stringify(alerts));
  showToast("Action bloquee. L'admin a ete alerte.");
}

function showSecurityOverlay() {
  const overlay = document.getElementById("securityOverlay");
  overlay.classList.add("show");
  setTimeout(() => overlay.classList.remove("show"), 1800);
}

function renderAccountActions() {
  const actions = document.getElementById("accountActions");
  actions.innerHTML = `
    <span class="tag">${currentUser.premium ? "Premium" : "Gratuit"}</span>
    ${renderSubscriptionCountdown(currentUser)}
  `;
}

function renderSubscriptionCountdown(user) {
  if (!user?.premium || !user.subscriptionEnd) return "";

  const remainingDays = Math.max(
    0,
    Math.ceil((new Date(user.subscriptionEnd) - new Date()) / (1000 * 60 * 60 * 24))
  );
  return `<span class="tag countdown">${remainingDays} jours restants</span>`;
}

function expireCurrentSubscription() {
  if (!currentUser?.premium || !currentUser.subscriptionEnd) return;
  if (new Date(currentUser.subscriptionEnd) > new Date()) return;

  currentUser.premium = false;
  delete currentUser.subscriptionStart;
  delete currentUser.subscriptionEnd;
  delete currentUser.subscriptionDays;
  localStorage.setItem("ega_users", JSON.stringify(viewerStore.users));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}
