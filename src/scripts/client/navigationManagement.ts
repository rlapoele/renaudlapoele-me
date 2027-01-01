import { DOM_ELEMENT_IDS } from "@scripts/client/menuManagement.ts";

function setupDesktopNavigation(): void {
  for (const group of document.querySelectorAll<HTMLElement>("[data-nav-dropdown]")) {
    const link = group.querySelector("a");
    const dropdown = group.querySelector("details");
    const toggle = group.querySelector("summary");
    if (!link || !dropdown || !toggle) continue;

    // Keep the link as a direct destination and the chevron as a native disclosure.
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      // Hovering another heading must not hide a focused submenu link.
      if (document.activeElement?.matches("[data-nav-dropdown] details a")) return;
      dropdown.open = true;
    });

    group.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse" && !dropdown.contains(document.activeElement)) {
        dropdown.open = false;
      }
    });

    group.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" && (event.target === link || event.target === toggle)) {
        event.preventDefault();
        dropdown.open = true;
        dropdown.querySelector("a")?.focus();
      }
    });

    group.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        dropdown.open = false;
      }
    });

    const closeOutside = (event: Event): void => {
      if (event.target instanceof Node && !group.contains(event.target)) {
        dropdown.open = false;
      }
    };

    document.addEventListener("focusin", closeOutside);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !dropdown.open) return;
      if (dropdown.contains(document.activeElement)) toggle.focus();
      dropdown.open = false;
    });
  }
}

export function setupNavigation(): void {
  setupDesktopNavigation();

  const menu = document.getElementById(DOM_ELEMENT_IDS.MENU_NAV);
  if (!(menu instanceof HTMLDialogElement)) return;

  // Close the dialog before the browser follows the link and focuses its target.
  for (const link of menu.querySelectorAll('a[href^="#"]')) {
    link.addEventListener("click", () => menu.close());
  }
}
