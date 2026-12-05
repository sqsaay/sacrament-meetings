import Link from 'next/link';
import { deleteMeeting } from '@/lib/actions';
import { isAdminSession } from '@/lib/auth-utils';

export default async function MeetingAdminActions({ meetingId }: { meetingId: number }) {
  if (!(await isAdminSession())) {
    return null;
  }

  return (
    <div className="meeting-card-actions">
      <Link className="meeting-edit-link" href={`/meetings/${meetingId}/edit`}>
        Edit
      </Link>
      <form action={deleteMeeting.bind(null, meetingId)}>
        <button
          type="submit"
          className="meeting-delete-button"
          aria-label={`Delete meeting ${meetingId}`}
        >
          Delete
        </button>
      </form>
    </div>
  );
}
