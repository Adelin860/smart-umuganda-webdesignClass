const login = document.getElementById("loginForm");
const register = document.getElementById("registerForm");
const tabs = document.querySelectorAll(".tab-btn");

function showForm(type) {
  tabs.forEach((btn) => btn.classList.remove("active"));
  hideAlert();

  if (type === "login") {
    login.classList.remove("hidden");
    register.classList.add("hidden");
    tabs[0].classList.add("active");
  } else {
    register.classList.remove("hidden");
    login.classList.add("hidden");
    tabs[1].classList.add("active");
  }
}

/* ── DEMO ACCOUNTS (encoded as email:password:role, base64) ──
   1 Admin + 2 Organizations, for demo/testing purposes only. */
const ENCODED_ACCOUNTS = [
  "YWRtaW5Ac21hcnR1bXVnYW5kYS5ydzpBZG1pbkAyMDI2OmFkbWlu",
  "d2FzYWNAc21hcnR1bXVnYW5kYS5ydzpXYXNhY0AyMDI2Om9yZ2FuaXphdGlvbg==",
  "cnRkYUBzbWFydHVtdWdhbmRhLnJ3OlJ0ZGFAMjAyNjpvcmdhbml6YXRpb24=",
];

function getDemoAccounts() {
  return ENCODED_ACCOUNTS.map((encoded) => {
    const [email, password, role] = atob(encoded).split(":");
    return { email, password, role };
  });
}

function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;
  const role = document.getElementById("loginRole").value;

  const accounts = getDemoAccounts();
  const match = accounts.find(
    (acc) => acc.email === email && acc.password === password && acc.role === role
  );

  if (match) {
    showAlert(`Welcome back — signed in as ${match.role}.`, "success");
    // Redirect target could differ per role; adjust paths as needed.
    setTimeout(() => {
      if (match.role === "admin") {
        window.location.href = "../admin/admin-dashboard.html";
      } else if (match.role === "organization") {
        window.location.href = "../organization/organization-dashboard.html";
      } else {
        window.location.href = "../../index.html";
      }
    }, 900);
  } else {
    showAlert("Invalid credentials for the selected role. Try a demo account below.", "error");
  }
}

function showAlert(message, type) {
  const alertBox = document.getElementById("authAlert");
  alertBox.textContent = message;
  alertBox.className = `auth-alert ${type}`;
}

function hideAlert() {
  const alertBox = document.getElementById("authAlert");
  alertBox.classList.add("hidden");
  alertBox.textContent = "";
}

function toggleDemoPanel() {
  const panel = document.getElementById("demoPanel");
  const isHidden = panel.classList.contains("hidden");

  if (isHidden) {
    renderDemoPanel();
  }
  panel.classList.toggle("hidden");
}

function renderDemoPanel() {
  const panel = document.getElementById("demoPanel");
  const accounts = getDemoAccounts();

  panel.innerHTML = accounts
    .map(
      (acc) => `
      <div class="demo-account" onclick="fillDemoAccount('${acc.email}', '${acc.password}', '${acc.role}')">
        <span class="demo-account-role">${acc.role}</span>
        <span class="demo-account-creds">${acc.email} / ${acc.password}</span>
      </div>`
    )
    .join("");
}

function fillDemoAccount(email, password, role) {
  document.getElementById("loginEmail").value = email;
  document.getElementById("loginPassword").value = password;
  document.getElementById("loginRole").value = role;
}