import Link from 'next/link';
import { isAdminSession } from '@/lib/auth-utils';
import { signOutAdmin } from '@/lib/auth-actions';

export default async function AuthControls() {
  if (await isAdminSession()) {
    return (
      <div className="admin-controls">
        <Link className="auth-control-link" href="/meetings/new">
          Create meeting
        </Link>
        <form action={signOutAdmin}>
          <button className="auth-control-button" type="submit">Sign out</button>
        </form>
      </div>
    );
  }

  return (
    <Link className="auth-control-link" href="/login">
      Sign in
    </Link>
  );
}
