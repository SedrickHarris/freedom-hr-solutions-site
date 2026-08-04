import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * className joiner that resolves Tailwind conflicts by "last argument wins".
 *
 * A plain join is not enough: when a caller passes a utility that collides
 * with a component's internal default (e.g. py-8 against Section's py-16),
 * both land in the class attribute and CSS picks the winner by stylesheet
 * emission order, not by argument order. twMerge strips the losing class so
 * the call site behaves the way every caller already assumes it does.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Ensure a path keeps the site's trailing-slash convention. */
export function withTrailingSlash(path: string): string {
  if (path === "/" || path.startsWith("#") || path.startsWith("http")) return path;
  return path.endsWith("/") ? path : `${path}/`;
}

/** Title-case a slug for use as a readable label fallback. */
export function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
