/** Le paramètre `redirect` est une donnée externe : seul un chemin interne est accepté. */
export function safeRedirect(value: string | null): string {
  if (value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) {
    return value
  }
  return "/catalogue"
}
