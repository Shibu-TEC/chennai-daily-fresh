/**
 * Password Policy Validator
 * PHASE 2: Enhanced password requirements
 * 
 * Requirements:
 * - Minimum 12 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 * - Not in common passwords list
 */

// Common weak passwords to reject
const COMMON_PASSWORDS = [
  'password', 'password123', '12345678', 'qwerty', 'abc123456',
  'password1', 'letmein', 'welcome', 'monkey', 'dragon',
  'master', 'admin', 'administrator', 'root', 'toor',
  '123123', '111111', '000000', 'pass', 'test',
  'guest', 'user', 'demo', 'info', 'example',
  'changes', 'access', 'secret', 'secure', 'system',
];

export interface PasswordValidationResult {
  valid: boolean;
  score: number; // 0-100
  errors: string[];
  warnings: string[];
}

/**
 * Validate password against security policy
 * Returns detailed validation result
 */
export function validatePassword(password: string): PasswordValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  let score = 0;

  if (!password) {
    errors.push('Password is required');
    return { valid: false, score: 0, errors, warnings };
  }

  // Check length
  if (password.length < 12) {
    errors.push('Password must be at least 12 characters long');
  } else {
    score += 20;
  }

  // Check uppercase
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter (A-Z)');
  } else {
    score += 20;
  }

  // Check lowercase
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter (a-z)');
  } else {
    score += 20;
  }

  // Check number
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number (0-9)');
  } else {
    score += 20;
  }

  // Check special character
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('Password must contain at least one special character (!@#$%^&*...)');
  } else {
    score += 20;
  }

  // Check against common passwords
  const lowerPassword = password.toLowerCase();
  if (COMMON_PASSWORDS.includes(lowerPassword)) {
    errors.push('This password is too common and has been compromised. Please choose a unique password.');
  }

  // Warnings for other patterns
  if (/(.)\1{2,}/.test(password)) {
    warnings.push('Avoid using the same character three times in a row');
  }

  if (/^[a-zA-Z]+$/.test(password) && password.length < 20) {
    warnings.push('Passwords with only letters are weaker; consider adding numbers and symbols');
  }

  if (/012|123|234|345|456|567|678|789|890|qwerty|asdfgh|zxcvbn/.test(lowerPassword)) {
    warnings.push('Avoid sequential or keyboard patterns in your password');
  }

  // Sequential or reversing patterns
  let isSequential = false;
  for (let i = 0; i < password.length - 2; i++) {
    const c1 = password.charCodeAt(i);
    const c2 = password.charCodeAt(i + 1);
    const c3 = password.charCodeAt(i + 2);
    
    // Check for sequential patterns
    if ((c2 === c1 + 1 && c3 === c2 + 1) || (c2 === c1 - 1 && c3 === c2 - 1)) {
      isSequential = true;
      break;
    }
  }

  if (isSequential) {
    warnings.push('Avoid sequential character patterns');
  }

  const valid = errors.length === 0;
  return { valid, score: Math.min(100, score), errors, warnings };
}

/**
 * Check if password needs complexity improvement
 * Returns true if password is acceptable but weak
 */
export function isWeakPassword(password: string): boolean {
  const result = validatePassword(password);
  return result.valid && result.score < 60;
}

/**
 * Get human-readable password policy requirements
 */
export function getPasswordPolicyInfo(): string {
  return `
Password Requirements:
✓ Minimum 12 characters
✓ At least one uppercase letter (A-Z)
✓ At least one lowercase letter (a-z)
✓ At least one number (0-9)
✓ At least one special character (!@#$%^&*...)
✗ Cannot be a common password

Example strong password: SecurePass123!
`.trim();
}

/**
 * Batch validate multiple passwords
 */
export function validatePasswords(passwords: string[]): PasswordValidationResult[] {
  return passwords.map(pwd => validatePassword(pwd));
}

/**
 * Generate a password strength meter value (0-100)
 */
export function getPasswordStrength(password: string): number {
  const result = validatePassword(password);
  return result.score;
}

/**
 * Check if password has been compromised (basic check against known list)
 * For production, integrate with Have I Been Pwned API
 */
export async function checkIfCompromised(password: string): Promise<boolean> {
  // This is a basic local check. In production, you should use:
  // - Have I Been Pwned API (https://haveibeenpwned.com/API)
  // - Similar services
  
  const lowerPassword = password.toLowerCase();
  
  // Check against common/weak passwords
  if (COMMON_PASSWORDS.includes(lowerPassword)) {
    return true;
  }

  // Add more sophisticated checks here
  // For now, return false if it passes our validation
  const validation = validatePassword(password);
  return !validation.valid;
}
