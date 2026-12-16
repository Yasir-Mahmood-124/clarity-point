/**
 * aria-current value for a navigation link: "page" on the page itself,
 * "true" on a section parent (Services, while on a service page).
 */
export function currentState(pathname: string, href: string): "page" | "true" | undefined {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(`${href}/`)) return "true";
  return undefined;
}
