export function enableLinkElement(element: HTMLAnchorElement): void {
  if (element) {
    element.inert = false;
  }
}

export function disableLinkElement(element: HTMLAnchorElement): void {
  if (element) {
    element.inert = true;
  }
}

export function disableElement(element: HTMLElement): void {
  if (element) {
    if(element instanceof HTMLAnchorElement) {
      disableLinkElement(element);
    }
    else {
      element.setAttribute('disabled', '');
      element.setAttribute('aria-disabled', 'true');
    }
  }
}

export function enableElement(element: HTMLElement): void {
  if (element) {
    if (element instanceof HTMLAnchorElement) {
      enableLinkElement(element);
    }
    else {
      element.removeAttribute('disabled');
      element.removeAttribute('aria-disabled');
    }
  }
}

export function disableElements(elements: HTMLElement[]): void {
  elements.forEach((element):void => {
    disableElement(element);
  });
}

export function enableElements(elements: HTMLElement[]): void {
  elements.forEach((element):void => {
    enableElement(element)
  });
}
