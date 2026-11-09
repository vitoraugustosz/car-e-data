import type { ReactNode } from 'react';
import './styles.css';

interface HeroImageProps {
  imagem: string;
  imagemReserva?: string;
  titulo?: string;
  subtitulo: string;
  children?: ReactNode;
}

function TituloMarca() {
  return (
    <h1 className="hero__titulo" aria-label="Car & Data">
      <span aria-hidden="true">CAR</span>
      <span className="hero__barra" aria-hidden="true" />
      <span aria-hidden="true">&amp;</span>
      <span className="hero__barra" aria-hidden="true" />
      <span aria-hidden="true">DATA</span>
    </h1>
  );
}
function HeroImage({
  imagem,
  imagemReserva,
  titulo,
  subtitulo,
  children,
}: HeroImageProps) {
  const imagens = [imagem, imagemReserva].filter(Boolean).map((url) => `url(${url})`);

  return (
    <header className="hero" style={{ backgroundImage: imagens.join(', ') }}>
      {children}
      <div className="hero__conteudo">
        {titulo ? <h1 className="hero__titulo">{titulo}</h1> : <TituloMarca />}
        <p className="hero__subtitulo">{subtitulo}</p>
      </div>
    </header>
  );
}
export default HeroImage
