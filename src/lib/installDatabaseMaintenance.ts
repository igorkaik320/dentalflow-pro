import { toast } from "sonner";
import {
  createMaintenanceFetch, DATABASE_PAUSED_MESSAGE, DATABASE_WRITES_PAUSED, isDatabaseWriteAction,
} from "./databaseMaintenance";

// Install before the application/client modules, including on hot updates.
const stateKey = "__controlClinicMaintenance";
type MaintenanceWindow = Window & {
  [stateKey]?: { originalFetch: typeof fetch; click: (event: MouseEvent) => void };
};
const host = window as MaintenanceWindow;
const previous = host[stateKey];
const originalFetch = previous?.originalFetch ?? window.fetch.bind(window);
if (previous) document.removeEventListener("click", previous.click, true);

const notify = () => toast.error(DATABASE_PAUSED_MESSAGE, { id: "database-writes-paused", duration: 8000 });
const click = (event: MouseEvent) => {
  if (!DATABASE_WRITES_PAUSED || !(event.target instanceof Element)) return;
  const button = event.target.closest('button, [role="menuitem"]');
  if (!button || button.hasAttribute("disabled")) return;
  const labels = [button.getAttribute("aria-label"), button.getAttribute("title"), button.textContent];
  if (!labels.some(label => label && isDatabaseWriteAction(label))) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  notify();
};

window.fetch = createMaintenanceFetch(originalFetch, new URL(import.meta.env.VITE_SUPABASE_URL).origin, notify);
document.addEventListener("click", click, true);
host[stateKey] = { originalFetch, click };