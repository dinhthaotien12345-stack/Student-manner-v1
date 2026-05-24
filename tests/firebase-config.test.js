import { describe, it, expect, vi, beforeEach } from "vitest";
import { formatFirebaseError, ERROR_MESSAGES } from "../scripts/firebase-config.js";

describe("formatFirebaseError", () => {
  describe("Known Firebase Error Codes", () => {
    it("should return Vietnamese message for network error", () => {
      const error = { code: "auth/network-request-failed" };
      const result = formatFirebaseError(error);

      expect(result).toBe("Không thể kết nối mạng. Vui lòng kiểm tra kết nối Internet.");
    });

    it("should return Vietnamese message for user not found", () => {
      const error = { code: "auth/user-not-found" };
      const result = formatFirebaseError(error);

      expect(result).toBe("Email không tồn tại. Vui lòng đăng ký.");
    });

    it("should return Vietnamese message for wrong password", () => {
      const error = { code: "auth/wrong-password" };
      const result = formatFirebaseError(error);

      expect(result).toBe("Mật khẩu không đúng.");
    });

    it("should return Vietnamese message for invalid email", () => {
      const error = { code: "auth/invalid-email" };
      const result = formatFirebaseError(error);

      expect(result).toBe("Email không hợp lệ.");
    });

    it("should return Vietnamese message for email already in use", () => {
      const error = { code: "auth/email-already-in-use" };
      const result = formatFirebaseError(error);

      expect(result).toBe("Email đã được sử dụng. Vui lòng đăng nhập.");
    });

    it("should return Vietnamese message for weak password", () => {
      const error = { code: "auth/weak-password" };
      const result = formatFirebaseError(error);

      expect(result).toBe("Mật khẩu quá yếu, tối thiểu 6 ký tự.");
    });
  });

  describe("Unknown Error Codes", () => {
    it("should use Firebase error message for unknown error code", () => {
      const error = { code: "auth/unknown-error", message: "Firebase: Some unknown error." };
      const result = formatFirebaseError(error);

      expect(result).toBe("Some unknown error.");
    });

    it("should remove 'Firebase:' prefix from error message", () => {
      const error = {
        code: "some/unknown",
        message: "Firebase: Custom error message",
      };
      const result = formatFirebaseError(error);

      expect(result).toBe("Custom error message");
    });
  });

  describe("Edge Cases", () => {
    it("should handle null error", () => {
      const result = formatFirebaseError(null);
      expect(result).toBe("Có lỗi xảy ra. Vui lòng thử lại sau.");
    });

    it("should handle undefined error", () => {
      const result = formatFirebaseError(undefined);
      expect(result).toBe("Có lỗi xảy ra. Vui lòng thử lại sau.");
    });

    it("should handle error with no code property", () => {
      const error = { message: "Some error" };
      const result = formatFirebaseError(error);
      expect(result).toBe("Có lỗi xảy ra. Vui lòng thử lại sau.");
    });

    it("should handle error with empty message", () => {
      const error = { code: "some/error", message: "" };
      const result = formatFirebaseError(error);
      expect(result).toBe("Có lỗi xảy ra. Vui lòng thử lại sau.");
    });

    it("should handle error with no message property", () => {
      const error = { code: "some/error" };
      const result = formatFirebaseError(error);
      expect(result).toBe("Có lỗi xảy ra. Vui lòng thử lại sau.");
    });
  });

  describe("ERROR_MESSAGES Map", () => {
    it("should export ERROR_MESSAGES constant", () => {
      expect(ERROR_MESSAGES).toBeDefined();
      expect(typeof ERROR_MESSAGES).toBe("object");
    });

    it("should have all required error codes", () => {
      const requiredCodes = [
        "auth/network-request-failed",
        "auth/user-not-found",
        "auth/wrong-password",
        "auth/invalid-email",
        "auth/email-already-in-use",
        "auth/weak-password",
      ];

      requiredCodes.forEach((code) => {
        expect(ERROR_MESSAGES).toHaveProperty(code);
      });
    });
  });
});
