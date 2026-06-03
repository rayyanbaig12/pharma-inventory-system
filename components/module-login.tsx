'use client';

import Image from 'next/image';
import Link from 'next/link';
import { EyeOff, KeyRound, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { FormEvent } from 'react';
import { useState } from 'react';

const MODULE_EMAIL = 'customer@pharmacy.com';
const MODULE_PASSWORD = 'customer123';

export function ModuleLogin() {
  const router = useRouter();
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim().toLowerCase();
    const password = String(form.get('password') ?? '');

    if (email === MODULE_EMAIL && password === MODULE_PASSWORD) {
      setError('');
      router.push('/modules/dashboard');
      return;
    }

    setError('Invalid customer login. Demo credentials use karein.');
  }

  return (
    <main className="module-login-screen">
      <section className="module-login-visual" aria-label="Pharmacy illustration">
        <Image
          alt="Pharmacy shelves"
          className="module-login-visual-image"
          fill
          priority
          sizes="330px"
          src="/auth/pharmacy-shelf.png"
        />
      </section>

      <section className="module-login-brand">
        <div className="module-brand-plus">
          <span />
        </div>
        <h1>Pharmacy MVP</h1>
        <p>Smart Pharmacy Management</p>
        <p>Manage your inventory, sales, purchases and customers with ease.</p>
      </section>

      <section className="module-login-card">
        <div className="module-login-title">
          <h2>Welcome Back!</h2>
          <p>Login to your account</p>
        </div>

        <form className="module-login-form" onSubmit={handleSubmit}>
          <label>
            <span>Email</span>
            <div className="module-input">
              <Mail />
              <input autoComplete="email" name="email" placeholder="Enter your email" required type="email" />
            </div>
          </label>

          <label>
            <span>Password</span>
            <div className="module-input">
              <KeyRound />
              <input autoComplete="current-password" name="password" placeholder="Enter your password" required type="password" />
              <EyeOff />
            </div>
          </label>

          {error ? <p className="module-auth-error">{error}</p> : null}

          <div className="module-login-row">
            <label>
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <Link href="/modules/forgot-password">Forgot Password?</Link>
          </div>

          <button type="submit">Sign In</button>
        </form>

        <p className="module-login-link">
          Don&apos;t have an account? <Link href="/modules/signup">Sign up</Link>
        </p>
        <p className="module-demo-copy">
          Demo: <strong>{MODULE_EMAIL}</strong> / <strong>{MODULE_PASSWORD}</strong>
        </p>
      </section>
    </main>
  );
}
