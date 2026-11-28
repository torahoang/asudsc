/** 📍 Location · 📅 Date · ⏰ Time, one per line like the Webflow banner. */
export default function EventTags({ location, date, time }: { location: string; date: string; time: string }) {
  const tags = [
    { icon: '📍', label: 'Location', value: location },
    { icon: '📅', label: 'Date', value: date },
    { icon: '⏰', label: 'Time', value: time },
  ];

  return (
    <ul className="mx-auto flex w-fit flex-col items-start gap-2 text-base text-neutral-800">
      {tags.map((tag) => (
        <li key={tag.label} className="flex items-center gap-2">
          <span aria-hidden="true">{tag.icon}</span>
          <span>
            <span className="font-semibold">{tag.label}:</span> {tag.value}
          </span>
        </li>
      ))}
    </ul>
  );
}
