/**
 * Frontend File Validator
 * Client-side checks BEFORE uploading — saves bandwidth and gives instant feedback
 */

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

// ── Allowed MIME types per tool ───────────────────────────────────────────────
const ALLOWED_TYPES: Record<string, string[]> = {
  image:  ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'],
  pdf:    ['application/pdf'],
  docx:   ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  epub:   ['application/epub+zip'],
};

// ── Max sizes in MB ───────────────────────────────────────────────────────────
const MAX_SIZE_MB: Record<string, number> = {
  image: 20,
  pdf:   50,
  docx:  20,
  epub:  30,
};

export function validateFile(file: File, group: keyof typeof ALLOWED_TYPES): ValidationResult {
  // 1. Empty file
  if (!file || file.size === 0) {
    return { valid: false, error: 'File is empty.' };
  }

  // 2. MIME type check
  const allowed = ALLOWED_TYPES[group] ?? [];
  if (!allowed.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file type. Please upload a valid ${group.toUpperCase()} file.`,
    };
  }

  // 3. Size check
  const maxMB  = MAX_SIZE_MB[group] ?? 10;
  const sizeMB = file.size / (1024 * 1024);
  if (sizeMB > maxMB) {
    return {
      valid: false,
      error: `File too large (${sizeMB.toFixed(1)} MB). Maximum allowed: ${maxMB} MB.`,
    };
  }

  // 4. Filename sanity
  if (file.name.includes('..') || /[<>:"/\\|?*]/.test(file.name)) {
    return { valid: false, error: 'Invalid filename detected.' };
  }

  return { valid: true };
}

export function validateFiles(files: File[], group: keyof typeof ALLOWED_TYPES): ValidationResult {
  if (!files.length) return { valid: false, error: 'No files selected.' };
  for (const file of files) {
    const result = validateFile(file, group);
    if (!result.valid) return result;
  }
  return { valid: true };
}
