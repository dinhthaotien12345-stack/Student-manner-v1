import { auth, formatFirebaseError } from "../firebase-config.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Enhance existing taskbar/header markup: set active nav item, populate user info, wire logout
document.addEventListener("DOMContentLoaded", () => {
  const page = (window.location.pathname || "").split("/").pop() || "index.html";
  const map = {
    "dashboard.html": "navDashboard",
    "students.html": "navStudents",
    "grades.html": "navGrades",
    "statistics.html": "navStatistics",
    "top-students.html": "navTop",
    "profile.html": "navProfile",
    "index.html": null,
  };

  // set active class on nav
  document.querySelectorAll(".taskbar-item").forEach((el) => el.classList.remove("active"));
  const activeId = map[page];
  if (activeId) {
    const activeEl = document.getElementById(activeId);
    if (activeEl) activeEl.classList.add("active");
  }

  // default user info per spec
  const defaultName = "Tùng Đinh";
  const defaultEmail = "dinhthaotien12345@gmail.com";

  const nameEl = document.getElementById("taskbarUserName");
  const emailEl = document.getElementById("taskbarUserEmail");
  const logoutBtn = document.getElementById("taskbarLogoutBtn");

  if (nameEl) nameEl.textContent = defaultName;
  if (emailEl) emailEl.textContent = defaultEmail;

  // keep UI in sync with Firebase auth
  onAuthStateChanged(auth, (user) => {
    if (user) {
      if (nameEl) nameEl.textContent = user.displayName || defaultName;
      if (emailEl) emailEl.textContent = user.email || defaultEmail;
    } else {
      // if on protected pages, don't force redirect here - leave existing page scripts to handle
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      if (!confirm("Bạn có chắc muốn đăng xuất?")) return;
      try {
        await signOut(auth);
        // redirect to login
        window.location.href = "index.html";
      } catch (err) {
        const msg = formatFirebaseError(err);
        // fallback alert if no global message area
        const globalMsg = document.getElementById("globalMsg");
        if (globalMsg) {
          globalMsg.style.display = "flex";
          globalMsg.className = `global-message error`;
          globalMsg.innerHTML = `<i class="fas fa-exclamation-circle"></i><span>Đăng xuất thất bại: ${msg}</span>`;
        } else {
          alert("Đăng xuất thất bại: " + msg);
        }
      }
    });
  }
});

export default null;
