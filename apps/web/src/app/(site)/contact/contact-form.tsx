'use client';

import { Button } from '@repo/ui/components/button';
import { useActionState, useEffect, useRef } from 'react';
import { type ContactFormState, submitContact } from './actions';

const INITIAL_STATE: ContactFormState = { status: 'idle', message: '' };

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState(submitContact, INITIAL_STATE);

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form action={action} className="flex flex-col gap-4" ref={formRef}>
      <Field label="Name" name="name" required />
      <Field label="Email" name="email" required type="email" />
      <Field label="Phone" name="phone" type="tel" />
      <Field label="Subject" name="subject" required />
      <label className="flex flex-col gap-1 text-sm">
        Message
        <textarea
          className="min-h-32 rounded-md border bg-background px-3 py-2"
          name="message"
          required
        />
      </label>
      <Button disabled={pending} type="submit">
        {pending ? 'Sending…' : 'Send message'}
      </Button>
      {state.message ? (
        <p role={state.status === 'error' ? 'alert' : 'status'}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      {label}
      <input
        className="h-10 rounded-md border bg-background px-3"
        name={name}
        required={required}
        type={type}
      />
    </label>
  );
}
