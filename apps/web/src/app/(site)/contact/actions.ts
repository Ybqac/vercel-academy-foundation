'use server';

import { track } from '@vercel/analytics/server';
import { submitContactForm } from '@repo/api/brand';

export type ContactFormState = {
  status: 'idle' | 'success' | 'error';
  message: string;
};

export async function submitContact(
  _previous: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = readField(formData, 'name');
  const email = readField(formData, 'email');
  const subject = readField(formData, 'subject');
  const message = readField(formData, 'message');
  const phone = readField(formData, 'phone');

  if (!(name && email && subject && message)) {
    return {
      status: 'error',
      message: 'Name, email, subject, and message are required.',
    };
  }

  try {
    const result = await submitContactForm({
      name,
      email,
      subject,
      message,
      phone: phone || undefined,
    });

    await track('contact_form_submit');

    return { status: 'success', message: result.message };
  } catch (error) {
    const text =
      error instanceof Error ? error.message : 'Could not send your message.';

    return { status: 'error', message: text };
  }
}

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}
