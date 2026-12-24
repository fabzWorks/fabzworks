export default function PersonAvatar({
  name,
  photo,
  className,
}: {
  name: string;
  photo?: string;
  className: string;
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className={`${className} overflow-hidden`}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt={name} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <span className="flex h-full w-full items-center justify-center bg-[var(--accent-soft)] text-lg font-semibold text-[var(--accent)]">
          {initials}
        </span>
      )}
    </div>
  );
}
