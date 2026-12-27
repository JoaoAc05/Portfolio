import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { parseRoute, type RouteInfo } from "./routes";
import "./index.css";

const root = document.getElementById("root")!;
const route: RouteInfo = root.dataset.route
  ? JSON.parse(root.dataset.route)
  : parseRoute(window.location.pathname, import.meta.env.BASE_URL);
const app = <App route={route} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
