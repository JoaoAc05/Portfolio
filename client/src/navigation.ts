import { routePath, withBase, type Kind, type RouteInfo } from "./routes";
import type { Locale } from "./data/localized";
export const base = import.meta.env.BASE_URL;
export const href = (locale: Locale, kind: Kind, id?: string) =>
  withBase(routePath({ locale, kind, id }), base);
export const asset = (path: string) => withBase(path, base);
export const alternateHref = (route: RouteInfo, locale: Locale) =>
  href(locale, route.kind === "notfound" ? "home" : route.kind, route.id);
