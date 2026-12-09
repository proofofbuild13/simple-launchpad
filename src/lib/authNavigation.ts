export function getRoleHomePath(role: string | null | undefined): string | null {
  if (role === "startup") return "/startup";
  if (role === "builder") return "/collective";
  return null;
}