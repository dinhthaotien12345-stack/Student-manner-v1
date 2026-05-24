import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBPL-p12JSk4yzurItuc3kKigf4kGSjNNQ",
  authDomain: "jsi05-795f4.firebaseapp.com",
  projectId: "jsi05-795f4",
  storageBucket: "jsi05-795f4.firebasestorage.app",
  messagingSenderId: "488243869322",
  appId: "1:488243869322:web:92b21ff56da9ba48931f73",
  measurementId: "G-S7HME7VQF3",
};

/**
 * Firebase Error Messages Map
 * Ánh xạ các mã lỗi Firebase sang thông báo tiếng Việt
 * @type {Object.<string, string>}
 */
export const ERROR_MESSAGES = {
  "auth/network-request-failed": "Không thể kết nối mạng. Vui lòng kiểm tra kết nối Internet.",
  "auth/user-not-found": "Email không tồn tại. Vui lòng đăng ký.",
  "auth/wrong-password": "Mật khẩu không đúng.",
  "auth/invalid-email": "Email không hợp lệ.",
  "auth/email-already-in-use": "Email đã được sử dụng. Vui lòng đăng nhập.",
  "auth/weak-password": "Mật khẩu quá yếu, tối thiểu 6 ký tự.",
};

/**
 * Format Firebase Error
 * Chuyển đổi Firebase error object sang thông báo lỗi bằng tiếng Việt
 * @param {Error} error - Firebase error object
 * @returns {string} Thông báo lỗi tiếng Việt
 */
export function formatFirebaseError(error) {
  if (!error || !error.code) {
    return "Có lỗi xảy ra. Vui lòng thử lại sau.";
  }

  if (ERROR_MESSAGES[error.code]) {
    return ERROR_MESSAGES[error.code];
  }

  return error.message
    ? error.message.replace("Firebase:", "").trim()
    : "Có lỗi xảy ra. Vui lòng thử lại sau.";
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
