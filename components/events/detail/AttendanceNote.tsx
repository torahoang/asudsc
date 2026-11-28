/** "{n} people attended this event." Hidden when the event has no head count. */
export default function AttendanceNote({ attendance }: { attendance?: string }) {
  if (!attendance) return null;
  return (
    <p className="text-base text-neutral-700">
      <span aria-hidden="true">👥</span> <span className="font-semibold">{attendance}</span> people attended this event.
    </p>
  );
}
