/** Rola até o elemento, sem animação para quem prefere movimento reduzido. */
export function rolarAteElemento(elemento: HTMLElement | null): void {
  if (!elemento) return;

  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  elemento.scrollIntoView({
    behavior: reduzirMovimento ? 'auto' : 'smooth',
    block: 'start',
  });
}
