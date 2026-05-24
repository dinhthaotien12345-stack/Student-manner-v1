import { describe, it, expect } from "vitest";
import {
  isValidEmail,
  validatePassword,
  normalizeEmail,
  maskEmail,
} from "../scripts/validators.js";

describe("Email Validators", () => {
  describe("isValidEmail", () => {
    it("should return true for valid emails", () => {
      const validEmails = [
        "user@example.com",
        "john.doe@company.co.uk",
        "test+tag@domain.org",
        "firstname.lastname@domain.io",
      ];

      validEmails.forEach((email) => {
        expect(isValidEmail(email)).toBe(true);
      });
    });

    it("should return false for invalid emails", () => {
      const invalidEmails = [
        "user@",
        "@example.com",
        "user.example.com",
        "user @example.com",
        "user@example",
        "user@@example.com",
        "",
        "   ",
      ];

      invalidEmails.forEach((email) => {
        expect(isValidEmail(email)).toBe(false);
      });
    });

    it("should handle null or undefined", () => {
      expect(isValidEmail(null)).toBe(false);
      expect(isValidEmail(undefined)).toBe(false);
    });

    it("should handle non-string types", () => {
      expect(isValidEmail(123)).toBe(false);
      expect(isValidEmail({})).toBe(false);
      expect(isValidEmail([])).toBe(false);
    });
  });

  describe("normalizeEmail", () => {
    it("should trim and lowercase email", () => {
      expect(normalizeEmail("  USER@EXAMPLE.COM  ")).toBe("user@example.com");
      expect(normalizeEmail("John.Doe@EXAMPLE.COM")).toBe("john.doe@example.com");
    });

    it("should return empty string for non-string input", () => {
      expect(normalizeEmail(null)).toBe("");
      expect(normalizeEmail(undefined)).toBe("");
      expect(normalizeEmail(123)).toBe("");
    });
  });

  describe("maskEmail", () => {
    it("should mask valid email correctly", () => {
      expect(maskEmail("user@example.com")).toBe("u***r@example.com");
      expect(maskEmail("johndoe@company.co.uk")).toBe("j******e@company.co.uk");
      expect(maskEmail("a@b.com")).toBe("a@b.com");
    });

    it("should return empty string for invalid email", () => {
      expect(maskEmail("invalid-email")).toBe("");
      expect(maskEmail("")).toBe("");
      expect(maskEmail(null)).toBe("");
    });
  });
});

describe("Password Validators", () => {
  describe("validatePassword", () => {
    it("should accept strong passwords", () => {
      const result = validatePassword("StrongPass123");
      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it("should reject password too short", () => {
      const result = validatePassword("Short1");
      expect(result.valid).toBe(false);
      expect(result.errors).toContain("Mật khẩu phải có ít nhất 8 ký tự");
    });

    it("should reject password without uppercase", () => {
      const result = validatePassword("lowercase123");
      expect(result.valid).toBe(false);
      expect(result.errors).toContain("Mật khẩu phải chứa ít nhất 1 chữ hoa");
    });

    it("should reject password without lowercase", () => {
      const result = validatePassword("UPPERCASE123");
      expect(result.valid).toBe(false);
      expect(result.errors).toContain("Mật khẩu phải chứa ít nhất 1 chữ thường");
    });

    it("should reject password without number", () => {
      const result = validatePassword("NoNumbers");
      expect(result.valid).toBe(false);
      expect(result.errors).toContain("Mật khẩu phải chứa ít nhất 1 số");
    });

    it("should handle empty or null password", () => {
      const nullResult = validatePassword(null);
      expect(nullResult.valid).toBe(false);
      expect(nullResult.errors).toContain("Mật khẩu không được để trống");

      const emptyResult = validatePassword("");
      expect(emptyResult.valid).toBe(false);
    });

    it("should return multiple errors for weak password", () => {
      const result = validatePassword("weak");
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(1);
    });
  });
});
