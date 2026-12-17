export function getUserInitials(name?: string | null, email?: string | null): string {
  const cleanName = (name ?? '').trim();
  if (cleanName) {
    const parts = cleanName.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      const first = Array.from(parts[0])[0] ?? '';
      const last = Array.from(parts[parts.length - 1])[0] ?? '';
      return `${first}${last}`.toUpperCase();
    }
    return Array.from(parts[0]).slice(0, 2).join('').toUpperCase();
  }

  const cleanEmail = (email ?? '').trim();
  if (cleanEmail) {
    const localPart = cleanEmail.split('@')[0] ?? '';
    const tokens = localPart.split(/[._\-\s]+/).filter(Boolean);
    if (tokens.length >= 2) {
      const first = Array.from(tokens[0])[0] ?? '';
      const second = Array.from(tokens[1])[0] ?? '';
      return `${first}${second}`.toUpperCase();
    }
    if (tokens.length === 1) {
      return Array.from(tokens[0]).slice(0, 2).join('').toUpperCase();
    }
  }

  return 'L';
}
