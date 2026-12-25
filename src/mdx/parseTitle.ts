export default function parseTitle(raw: string | undefined) {
  if (!raw) {
    return null;
  }

  const match = raw.match(
    /(?:^|\s)title=(?:"([^"]+)"|'([^']+)'|(\S+))(?:\s|$)/,
  );
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? null;
}
