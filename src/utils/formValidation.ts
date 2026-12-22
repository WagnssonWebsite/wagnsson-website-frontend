export function validateForm(name: string, email: string, message: string) {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || trimmedName.length > 50) {
    return { error: "Name is required (Max 50 characters) " };
  }
  if (!trimmedEmail || trimmedEmail.length > 100) {
    return { error: "Email is required (Max 100 characters)" };
  }
  if (!trimmedMessage || trimmedMessage.length > 1000) {
    return { error: "A Message is required (Max 1000 characters)" };
  }

  return { value: { trimmedName, trimmedEmail, trimmedMessage } };
}
