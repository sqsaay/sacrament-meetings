import { LoginForm } from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="agenda-eyebrow">Meeting administration</p>
        <h1>Sign in</h1>
        <p>Sign in to create, edit, or delete meeting agendas.</p>
        <LoginForm />
      </section>
    </main>
  );
}
