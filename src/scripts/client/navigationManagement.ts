import { DOM_ELEMENT_IDS } from "@scripts/client/menuManagement.ts";

export function setupNavigation(): void {
  const menu = document.getElementById(DOM_ELEMENT_IDS.MENU_NAV);
  if (!(menu instanceof HTMLDialogElement)) return;

  // Close the dialog before the browser follows the link and focuses its target.
  for (const link of menu.querySelectorAll('a[href^="#"]')) {
    link.addEventListener("click", () => menu.close());
  }
}
