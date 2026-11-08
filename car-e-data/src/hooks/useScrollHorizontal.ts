import { useCallback, useRef } from 'react';


function useScrollHorizontal() {
  const faixaRef = useRef<HTMLDivElement>(null);

  const rolar = useCallback((direcao: 1 | -1) => {
    const faixa = faixaRef.current;
    if (!faixa) return;

    const primeiroCard = faixa.firstElementChild as HTMLElement | null;
    const espaco = parseFloat(getComputedStyle(faixa).columnGap) || 0;
    const passo = primeiroCard
      ? primeiroCard.offsetWidth + espaco
      : faixa.clientWidth * 0.8;

    const reduzirMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    faixa.scrollBy({
      left: direcao * passo,
      behavior: reduzirMovimento ? 'auto' : 'smooth',
    });
  }, []);

  const rolarParaEsquerda = useCallback(() => rolar(-1), [rolar]);
  const rolarParaDireita = useCallback(() => rolar(1), [rolar]);

  return { faixaRef, rolarParaEsquerda, rolarParaDireita };
}

export default useScrollHorizontal;