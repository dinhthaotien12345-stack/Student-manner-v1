/**
 * Email Validation Utility
 * Cung cấp các hàm validate email
 */

/**
 * Kiểm tra xem email có hợp lệ không
 * @param {string} email - Email string
 * @returns {boolean} True nếu email hợp lệ
 */
export function isValidEmail(email) {
  if (!email || typeof email !== "string") {
    return false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * Kiểm tra xem mật khẩu có đủ mạnh không
 * Yêu cầu: ít nhất 8 ký tự, 1 chữ hoa, 1 chữ thường, 1 số
 * @param {string} password - Password string
 * @returns {{valid: boolean, errors: string[]}} Kết quả validate
 */
export function validatePassword(password) {
  const errors = [];

  if (!password || typeof password !== "string") {
    return { valid: false, errors: ["Mật khẩu không được để trống"] };
  }

  if (password.length < 8) {
    errors.push("Mật khẩu phải có ít nhất 8 ký tự");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Mật khẩu phải chứa ít nhất 1 chữ hoa");
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Mật khẩu phải chứa ít nhất 1 chữ thường");
  }

  if (!/[0-9]/.test(password)) {
    errors.push("Mật khẩu phải chứa ít nhất 1 số");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Normalize email (trim + lowercase)
 * @param {string} email - Email string
 * @returns {string} Normalized email
 */
export function normalizeEmail(email) {
  if (typeof email !== "string") {
    return "";
  }
  return email.trim().toLowerCase();
}

/**
 * Mask email để hiển thị an toàn (ví dụ: user****@example.com)
 * @param {string} email - Email string
 * @returns {string} Masked email
 */
export function maskEmail(email) {
  if (!isValidEmail(email)) {
    return "";
  }

  const [localPart, domain] = email.split("@");
  const maskedLocal =
    localPart.charAt(0) + "*".repeat(localPart.length - 2) + localPart.charAt(localPart.length - 1);

  return `${maskedLocal}@${domain}`;
}
