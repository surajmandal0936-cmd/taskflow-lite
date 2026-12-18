export const MAX_TASK_LENGTH = 120;

export function validateTaskInput(rawValue) {
  const trimmed = (rawValue || '').trim();

  if (!trimmed) {
    return { valid: false, message: 'Please enter a task before adding.' };
  }

  if (trimmed.length > MAX_TASK_LENGTH) {
    return {
      valid: false,
      message: `Task must be ${MAX_TASK_LENGTH} characters or fewer.`
    };
  }

  return { valid: true, message: '', value: trimmed };
}
