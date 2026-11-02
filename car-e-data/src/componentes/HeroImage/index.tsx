import type { ReactNode } from 'react';
import './styles.css';

interface HeroImageProps {
  imagem: string;
  subtitulo: string;
  children?: ReactNode;
}

export default function HeroImage({ imagem, subtitulo, children }: HeroImageProps) {
  return (
    <header className="hero" style={{ backgroundImage: `url(${imagem})` }}>
      {children}
      <div className="hero__conteudo">
        <h1 className="hero__titulo" aria-label="Car & Data">
          <span aria-hidden="true">CAR</span>
          <span className="hero__barra" aria-hidden="true" />
          <span aria-hidden="true">&amp;</span>
          <span className="hero__barra" aria-hidden="true" />
          <span aria-hidden="true">DATA</span>
        </h1>
        <p className="hero__subtitulo">{subtitulo}</p>
      </div>
    </header>
  );
}
