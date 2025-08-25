'use client';

import Link from 'next/link';
import { useFormState } from 'react-dom';
import { auth } from '@/actions/auth-actions';

export default function AuthForm({ mode }) {
  const [formState, formAction] = useFormState(auth.bind(null, mode), {});
  return (
    <form id="auth-form" action={formAction}>
      <div>
        <img src="/images/auth-icon.jpg" alt="A lock icon" />
      </div>
      <p>
        <label htmlFor="email">Email</label>
        <input type="email" name="email" id="email" />
      </p>
      {formState.errors?.email && (
        <span className="form-errors">{formState.errors.email}</span>
      )}
      <p>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" />
      </p>
      {formState.errors?.password && (
        <span className="form-errors">{formState.errors.password}</span>
      )}
      <p>
        <button type="submit">
          {mode === 'login' ? 'Login' : 'Create Account'}
        </button>
      </p>
      <p>
        {mode === 'login' && (
          <Link href="/?mode=signup">Create an account</Link>
        )}
        {mode === 'signup' && (
          <Link href="/?mode=login">Already have an account? Login</Link>
        )}
      </p>
    </form>
  );
}
