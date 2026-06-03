'use client';

import type { FormEvent } from 'react';
import Link from 'next/link';
import { Mail, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const ADMIN_EMAIL = 'admin@coresaas.com';
const ADMIN_PASSWORD = 'admin123';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const password = String(form.get('password') ?? '');
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setError('');
      router.push('/dashboard');
      return;
    }

    setError('Invalid admin email or password.');
  }

  return (
    <main className="login-screen">
      <section className="login-card-next">
        <div className="login-logo">
          <Mail />
        </div>
        <h1>Welcome Back</h1>
        <form className="login-form-next" onSubmit={handleSubmit}>
          <label>
            <span className="sr-only">Email</span>
            <input autoComplete="email" name="email" placeholder="Email" required type="email" />
          </label>
          <label>
            <span className="sr-only">Password</span>
            <input autoComplete="current-password" name="password" placeholder="Password" required type="password" />
          </label>
          {error ? <p className="login-error">{error}</p> : null}
          <div className="login-options">
            <label>
              <input type="checkbox" />
              <span>Remember Me</span>
            </label>
            <Link href="/modules/login">Customer login</Link>
          </div>
          <button type="submit">Login</button>
          <p className="login-demo-copy">
            Admin: <strong>{ADMIN_EMAIL}</strong>
            <br />
            Password: <strong>{ADMIN_PASSWORD}</strong>
          </p>
        </form>
      </section>
      <Link className="login-admin-link" href="/modules/login">
        <ShieldCheck />
        Customer Modules
      </Link>
    </main>
  );
}
