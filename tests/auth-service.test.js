import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  loginUser,
  registerUser,
  logoutUser,
  getCurrentUser,
  resetPassword,
} from "../scripts/auth-service.js";

/**
 * Mock Firebase Auth Instance
 * Giả lập Firebase Auth để testing
 */
function createMockAuth(config = {}) {
  return {
    currentUser: config.currentUser || null,
    signInWithEmailAndPassword: vi.fn(async (email, password) => {
      if (config.signInError) {
        throw config.signInError;
      }
      return {
        user: {
          uid: "mock-uid-123",
          email: email,
        },
      };
    }),
    createUserWithEmailAndPassword: vi.fn(async (email, password) => {
      if (config.registerError) {
        throw config.registerError;
      }
      return {
        user: {
          uid: "mock-new-uid",
          email: email,
        },
      };
    }),
    sendPasswordResetEmail: vi.fn(async (email) => {
      if (config.resetError) {
        throw config.resetError;
      }
      return true;
    }),
    signOut: vi.fn(async () => {
      if (config.signOutError) {
        throw config.signOutError;
      }
    }),
  };
}

describe("Auth Service - Integration Tests", () => {
  let mockAuth;

  beforeEach(() => {
    mockAuth = createMockAuth();
  });

  describe("loginUser", () => {
    it("should login user successfully", async () => {
      const result = await loginUser(mockAuth, "user@example.com", "Password123");

      expect(result.success).toBe(true);
      expect(result.uid).toBe("mock-uid-123");
      expect(result.email).toBe("user@example.com");
      expect(mockAuth.signInWithEmailAndPassword).toHaveBeenCalledWith(
        "user@example.com",
        "Password123",
      );
    });

    it("should throw error when auth instance not provided", async () => {
      await expect(loginUser(null, "user@example.com", "password")).rejects.toThrow(
        "Auth instance not provided",
      );
    });

    it("should throw error when email or password missing", async () => {
      await expect(loginUser(mockAuth, "", "password")).rejects.toThrow(
        "Email và password không được để trống",
      );

      await expect(loginUser(mockAuth, "user@example.com", "")).rejects.toThrow(
        "Email và password không được để trống",
      );
    });

    it("should propagate Firebase errors", async () => {
      const firebaseError = new Error("auth/user-not-found");
      mockAuth = createMockAuth({ signInError: firebaseError });

      await expect(loginUser(mockAuth, "nonexistent@example.com", "password")).rejects.toThrow(
        "auth/user-not-found",
      );
    });
  });

  describe("registerUser", () => {
    it("should register user successfully", async () => {
      const result = await registerUser(mockAuth, "newuser@example.com", "Password123");

      expect(result.success).toBe(true);
      expect(result.uid).toBe("mock-new-uid");
      expect(result.email).toBe("newuser@example.com");
      expect(mockAuth.createUserWithEmailAndPassword).toHaveBeenCalledWith(
        "newuser@example.com",
        "Password123",
      );
    });

    it("should throw error when auth instance not provided", async () => {
      await expect(registerUser(null, "user@example.com", "password")).rejects.toThrow(
        "Auth instance not provided",
      );
    });

    it("should handle duplicate email error", async () => {
      const emailError = new Error("auth/email-already-in-use");
      mockAuth = createMockAuth({ registerError: emailError });

      await expect(registerUser(mockAuth, "existing@example.com", "Password123")).rejects.toThrow(
        "auth/email-already-in-use",
      );
    });
  });

  describe("logoutUser", () => {
    it("should logout user successfully", async () => {
      await logoutUser(mockAuth);
      expect(mockAuth.signOut).toHaveBeenCalled();
    });

    it("should throw error when auth instance not provided", async () => {
      await expect(logoutUser(null)).rejects.toThrow("Auth instance not provided");
    });

    it("should propagate logout errors", async () => {
      const signOutError = new Error("Sign out failed");
      mockAuth = createMockAuth({ signOutError });

      await expect(logoutUser(mockAuth)).rejects.toThrow("Sign out failed");
    });
  });

  describe("resetPassword", () => {
    it("should send password reset email successfully", async () => {
      const result = await resetPassword(mockAuth, "user@example.com");

      expect(result.success).toBe(true);
      expect(result.email).toBe("user@example.com");
      expect(mockAuth.sendPasswordResetEmail).toHaveBeenCalledWith("user@example.com");
    });

    it("should throw error when auth instance not provided", async () => {
      await expect(resetPassword(null, "user@example.com")).rejects.toThrow(
        "Auth instance not provided",
      );
    });

    it("should throw error when email is missing", async () => {
      await expect(resetPassword(mockAuth, "")).rejects.toThrow("Email không được để trống");
    });

    it("should propagate reset password errors", async () => {
      const resetError = new Error("auth/user-not-found");
      mockAuth = createMockAuth({ resetError });

      await expect(resetPassword(mockAuth, "missing@example.com")).rejects.toThrow(
        "auth/user-not-found",
      );
    });
  });

  describe("getCurrentUser", () => {
    it("should return current user when logged in", () => {
      const mockUser = { uid: "user-123", email: "user@example.com" };
      mockAuth = createMockAuth({ currentUser: mockUser });

      const result = getCurrentUser(mockAuth);
      expect(result).toEqual(mockUser);
    });

    it("should return null when no user logged in", () => {
      const result = getCurrentUser(mockAuth);
      expect(result).toBeNull();
    });

    it("should throw error when auth instance not provided", () => {
      expect(() => getCurrentUser(null)).toThrow("Auth instance not provided");
    });
  });
});
