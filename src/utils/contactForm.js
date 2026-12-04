const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjgdazzz';

/**
 * Validates and submits contact form payloads to Formspree.
 * Returns { ok, botSkipped, error } so UI never reports false success on network errors.
 */
export async function submitContactForm({ firstName, lastName, email, phone, message, honeypot }) {
  if (honeypot && honeypot.trim().length > 0) {
    return { ok: true, botSkipped: true, error: '' };
  }

  const trimmedFirst = String(firstName || '').trim().slice(0, 80);
  const trimmedLast = String(lastName || '').trim().slice(0, 80);
  const trimmedEmail = String(email || '').trim().slice(0, 160);
  const trimmedPhone = String(phone || '').trim().slice(0, 40);
  const trimmedMessage = String(message || '').trim().slice(0, 2000);

  if (!trimmedFirst || !trimmedLast || !trimmedEmail) {
    return { ok: false, botSkipped: false, error: 'Please fill in all required fields.' };
  }

  const formData = new FormData();
  formData.append('first_name', trimmedFirst);
  formData.append('last_name', trimmedLast);
  formData.append('email', trimmedEmail);
  formData.append('phone', trimmedPhone);
  formData.append('message', trimmedMessage);

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) {
      return { ok: false, botSkipped: false, error: 'Unable to send your message right now. Please try again or email us directly.' };
    }
    return { ok: true, botSkipped: false, error: '' };
  } catch {
    return { ok: false, botSkipped: false, error: 'Network error while sending your message. Please check your connection and try again.' };
  }
}
