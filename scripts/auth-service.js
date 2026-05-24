/**
 * Auth Service
 * Xử lý tất cả logic xác thực người dùng
 * Được thiết kế để testable bằng cách inject Firebase dependencies
 */

/**
 * Login user
 * @param {Object} auth - Firebase auth instance
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} User data
 */
export async function loginUser(auth, email, password) {
  if (!auth) {
    throw new Error("Auth instance not provided");
  }

  if (!email || !password) {
    throw new Error("Email và password không được để trống");
  }

  try {
    // Simulate Firebase signInWithEmailAndPassword
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    return {
      success: true,
      uid: userCredential.user.uid,
      email: userCredential.user.email,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Register user
 * @param {Object} auth - Firebase auth instance
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} User data
 */
export async function registerUser(auth, email, password) {
  if (!auth) {
    throw new Error("Auth instance not provided");
  }

  if (!email || !password) {
    throw new Error("Email và password không được để trống");
  }

  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    return {
      success: true,
      uid: userCredential.user.uid,
      email: userCredential.user.email,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Logout user
 * @param {Object} auth - Firebase auth instance
 * @returns {Promise<void>}
 */
export async function logoutUser(auth) {
  if (!auth) {
    throw new Error("Auth instance not provided");
  }

  try {
    await auth.signOut();
  } catch (error) {
    throw error;
  }
}

/**
 * Reset password
 * @param {Object} auth - Firebase auth instance
 * @param {string} email - User email
 * @returns {Promise<Object>} Result of password reset request
 */
export async function resetPassword(auth, email) {
  if (!auth) {
    throw new Error("Auth instance not provided");
  }

  if (!email) {
    throw new Error("Email không được để trống");
  }

  try {
    if (typeof auth.sendPasswordResetEmail === "function") {
      await auth.sendPasswordResetEmail(email);
    } else {
      throw new Error("Auth instance không hỗ trợ sendPasswordResetEmail");
    }

    return {
      success: true,
      email,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Get current user
 * @param {Object} auth - Firebase auth instance
 * @returns {Object|null} Current user or null
 */
export function getCurrentUser(auth) {
  if (!auth) {
    throw new Error("Auth instance not provided");
  }

  return auth.currentUser;
}
