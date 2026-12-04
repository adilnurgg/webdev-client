export const FACULTY_ROLES: string[] = ["FACULTY", "ADMIN", "TA"];

export const isFaculty = (user: { role?: string } | null | undefined) =>
  !!user && FACULTY_ROLES.includes(user.role ?? "");
