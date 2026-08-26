/**
 * Comprehensive Validation Utility for KuvakaHub
 */

export const validators = {
  // 1. Email format
  isValidEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(String(email).toLowerCase());
  },

  // 2. Strong password (8+ chars, upper, lower, number)
  isStrongPassword(password) {
    if (!password || password.length < 8) return false;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return hasUpper && hasLower && hasNumber;
  },

  // 3. Required field
  isRequired(value) {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    return true;
  },

  // 4. Min/Max string length
  isLengthBetween(value, min, max) {
    const len = (value || '').trim().length;
    return len >= min && len <= max;
  },

  // 5. Confirm password matcher
  doPasswordsMatch(password, confirmPassword) {
    return password === confirmPassword;
  }
};

export function validateForm(fields) {
  const errors = {};

  if ('email' in fields) {
    if (!validators.isRequired(fields.email)) {
      errors.email = 'Email is required';
    } else if (!validators.isValidEmail(fields.email)) {
      errors.email = 'Please provide a valid email format';
    }
  }

  if ('password' in fields) {
    if (!validators.isRequired(fields.password)) {
      errors.password = 'Password is required';
    } else if (!validators.isStrongPassword(fields.password)) {
      errors.password = 'Password must be at least 8 characters with upper, lower, and numbers';
    }
  }

  if ('confirmPassword' in fields && 'password' in fields) {
    if (!validators.doPasswordsMatch(fields.password, fields.confirmPassword)) {
      errors.confirmPassword = 'Passwords do not match';
    }
  }

  if ('title' in fields) {
    if (!validators.isRequired(fields.title)) {
      errors.title = 'Title is required';
    } else if (!validators.isLengthBetween(fields.title, 3, 100)) {
      errors.title = 'Title must be between 3 and 100 characters';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export default validators;
