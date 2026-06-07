const crypto = require("crypto");
const fs = require("fs");
const http = require("http");
const path = require("path");

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "db.json");
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const EMAILJS_CONFIG = {
  publicKey: "5aOa0-s-jxVbE7qWY",
  serviceId: "Gestion26",
  templateId: "template_osr6gic",
  fromEmail: "ecogestionacademytn@gmail.com",
};

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

ensureDatabase();
syncAdminAccount();

const server = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith("/api/")) {
      await handleApi(req, res);
      return;
    }

    serveStatic(req, res);
  } catch (error) {
    sendJson(res, 500, { error: "server_error", message: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`EcoGestion backend running on http://localhost:${PORT}`);
});

async function handleApi(req, res) {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const route = `${req.method} ${url.pathname}`;

  if (route === "POST /api/auth/signup") {
    const body = await readJson(req);
    const db = readDb();
    const email = normalizeEmail(body.email);

    if (!email || !body.password || !body.name) {
      sendJson(res, 400, { error: "missing_fields", message: "Nom, email et mot de passe sont obligatoires." });
      return;
    }

    if (db.users.some((user) => user.email === email)) {
      sendJson(res, 409, { error: "email_exists", message: "Un compte existe deja avec cet email." });
      return;
    }

    const user = {
      id: crypto.randomUUID(),
      name: String(body.name).trim(),
      email,
      passwordHash: hashPassword(body.password),
      region: String(body.region || ""),
      gender: String(body.gender || ""),
      profilePhoto: String(body.profilePhoto || ""),
      role: "student",
      premium: false,
      createdAt: new Date().toISOString(),
    };

    db.users.push(user);
    const session = createSession(db, user.id);
    writeDb(db);
    sendJson(res, 201, { token: session.token, user: publicUser(user) });
    return;
  }

  if (route === "POST /api/auth/login" || route === "POST /api/admin/login") {
    const body = await readJson(req);
    const db = readDb();
    const email = normalizeEmail(body.email);
    const user = db.users.find((item) => item.email === email);

    if (!user || !verifyPassword(body.password || "", user.passwordHash)) {
      sendJson(res, 401, { error: "invalid_credentials", message: "Email ou mot de passe incorrect." });
      return;
    }

    if (route === "POST /api/admin/login" && user.role !== "admin") {
      sendJson(res, 403, { error: "admin_only", message: "Ce compte n'est pas admin." });
      return;
    }

    const session = createSession(db, user.id);
    writeDb(db);
    sendJson(res, 200, { token: session.token, user: publicUser(user) });
    return;
  }

  if (route === "GET /api/me") {
    const { db, user } = requireUser(req, res);
    if (!user) return;
    sendJson(res, 200, { user: publicUser(user) });
    return;
  }

  if (route === "POST /api/password-reset/request") {
    const body = await readJson(req);
    const db = readDb();
    const email = normalizeEmail(body.email);
    const user = db.users.find((item) => item.email === email && item.role !== "admin");

    if (!user) {
      sendJson(res, 404, { error: "not_found", message: "Aucun compte eleve trouve avec cet email." });
      return;
    }

    const code = generateCode();
    const reset = {
      id: crypto.randomUUID(),
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      fromEmail: EMAILJS_CONFIG.fromEmail,
      code,
      used: false,
      status: "email-pending",
      createdAt: new Date().toISOString(),
    };

    try {
      await sendResetEmail(user, code);
      reset.status = "email-sent";
      reset.emailSentAt = new Date().toISOString();
    } catch (error) {
      reset.status = "email-error";
      reset.emailError = error.message;
    }

    db.passwordResets.unshift(reset);
    writeDb(db);
    sendJson(res, 201, { reset: publicReset(reset) });
    return;
  }

  if (route === "POST /api/premium-requests") {
    const { db, user } = requireUser(req, res);
    if (!user) return;
    const body = await readJson(req);
    const request = {
      id: crypto.randomUUID(),
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      message: String(body.message || ""),
      image: String(body.image || ""),
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    db.requests.unshift(request);
    writeDb(db);
    sendJson(res, 201, { request });
    return;
  }

  if (route === "POST /api/password-reset/confirm") {
    const body = await readJson(req);
    const db = readDb();
    const email = normalizeEmail(body.email);
    const reset = db.passwordResets.find((item) => item.userEmail === email && item.code === String(body.code || "") && !item.used);
    const user = db.users.find((item) => item.email === email && item.role !== "admin");

    if (!reset || !user) {
      sendJson(res, 400, { error: "bad_code", message: "Code incorrect ou deja utilise." });
      return;
    }

    user.passwordHash = hashPassword(body.password || "");
    reset.used = true;
    reset.status = "used";
    reset.usedAt = new Date().toISOString();
    writeDb(db);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (route === "GET /api/admin/password-resets") {
    const { db, user } = requireAdmin(req, res);
    if (!user) return;
    sendJson(res, 200, { resets: db.passwordResets.map(publicReset) });
    return;
  }

  if (route === "GET /api/admin/requests") {
    const { db, user } = requireAdmin(req, res);
    if (!user) return;
    sendJson(res, 200, { requests: db.requests });
    return;
  }

  if (req.method === "PATCH" && url.pathname.startsWith("/api/admin/requests/")) {
    const { db, user } = requireAdmin(req, res);
    if (!user) return;
    const requestId = url.pathname.split("/").pop();
    const body = await readJson(req);
    const request = db.requests.find((item) => item.id === requestId);
    const student = db.users.find((item) => item.id === request?.userId);

    if (!request) {
      sendJson(res, 404, { error: "not_found", message: "Demande introuvable." });
      return;
    }

    request.status = body.status === "approved" ? "approved" : "rejected";
    if (request.status === "approved" && student) {
      const days = Number(body.days || 330);
      const start = new Date();
      const end = new Date(start);
      end.setDate(end.getDate() + days);
      student.premium = true;
      student.subscriptionStart = start.toISOString();
      student.subscriptionEnd = end.toISOString();
      student.subscriptionDays = days;
    }

    writeDb(db);
    sendJson(res, 200, { request, user: student ? publicUser(student) : null });
    return;
  }

  if (route === "GET /api/admin/users") {
    const { db, user } = requireAdmin(req, res);
    if (!user) return;
    sendJson(res, 200, { users: db.users.map(publicUser) });
    return;
  }

  sendJson(res, 404, { error: "not_found", message: "Route introuvable." });
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.resolve(ROOT_DIR, pathname.slice(1));

  if (!filePath.startsWith(ROOT_DIR) || filePath.includes(`${path.sep}backend${path.sep}data${path.sep}`)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    res.writeHead(200, { "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
}

function ensureDatabase() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DB_FILE)) return;

  const db = {
    users: [],
    sessions: [],
    requests: [],
    passwordResets: [],
  };
  writeDb(db);
}

function syncAdminAccount() {
  const db = readDb();
  const adminEmail = normalizeEmail(process.env.ADMIN_EMAIL || "admin@ecogestion.tn");
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  const admin = db.users.find((user) => user.email === adminEmail);

  if (admin) {
    admin.name = admin.name || "Administrateur";
    admin.role = "admin";
    admin.premium = true;
    admin.passwordHash = hashPassword(adminPassword);
  } else {
    db.users.push({
      id: "admin-user",
      name: "Administrateur",
      email: adminEmail,
      passwordHash: hashPassword(adminPassword),
      role: "admin",
      premium: true,
      createdAt: new Date().toISOString(),
    });
  }

  writeDb(db);
}

function readDb() {
  const db = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  db.users ||= [];
  db.sessions ||= [];
  db.requests ||= [];
  db.passwordResets ||= [];
  return db;
}

function writeDb(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 1_000_000) req.destroy();
    });
    req.on("end", () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(String(password), salt, 100_000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, hash] = storedHash.split(":");
  const candidate = crypto.pbkdf2Sync(String(password), salt, 100_000, 64, "sha512").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(candidate, "hex"));
}

function createSession(db, userId) {
  const session = {
    token: crypto.randomBytes(32).toString("hex"),
    userId,
    expiresAt: Date.now() + SESSION_TTL_MS,
  };
  db.sessions = db.sessions.filter((item) => item.expiresAt > Date.now());
  db.sessions.push(session);
  return session;
}

function getBearerToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : "";
}

function requireUser(req, res) {
  const db = readDb();
  const token = getBearerToken(req);
  const session = db.sessions.find((item) => item.token === token && item.expiresAt > Date.now());
  const user = session ? db.users.find((item) => item.id === session.userId) : null;

  if (!user) {
    sendJson(res, 401, { error: "unauthorized", message: "Connexion requise." });
    return { db, user: null };
  }

  return { db, user };
}

function requireAdmin(req, res) {
  const result = requireUser(req, res);
  if (!result.user) return result;
  if (result.user.role !== "admin") {
    sendJson(res, 403, { error: "admin_only", message: "Acces admin requis." });
    return { db: result.db, user: null };
  }
  return result;
}

function publicUser(user) {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

function publicReset(reset) {
  return { ...reset };
}

function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function sendResetEmail(user, code) {
  const message = `Voici votre code de verification EcoGestion Academy: ${code}. Utilisez ce code pour choisir un nouveau mot de passe.`;
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS_CONFIG.serviceId,
      template_id: EMAILJS_CONFIG.templateId,
      user_id: EMAILJS_CONFIG.publicKey,
      template_params: {
        from_name: "EcoGestion Academy",
        from_email: EMAILJS_CONFIG.fromEmail,
        reply_to: EMAILJS_CONFIG.fromEmail,
        to_name: user.name,
        to_email: user.email,
        email: user.email,
        code,
        verification_code: code,
        subject: `Code de verification EcoGestion Academy - ${code}`,
        message,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`EmailJS ${response.status}: ${await response.text()}`);
  }
}
