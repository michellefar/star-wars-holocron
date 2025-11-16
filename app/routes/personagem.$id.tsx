import { useParams } from '@tanstack/react-router';
import type { Personagem } from '../types';
import { useState, useEffect } from 'react';

function DetalhePersonagem() {
  const { id } = useParams({ from: '/personagem/$id' });
  const [personagem, setPersonagem] = useState<Personagem | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function buscarDetalhes() {
      try {
        setCarregando(true);
        const res = await fetch(`https://swapi.dev/api/people/${id}/`);
        if (!res.ok) {
          throw new Error('Personagem não encontrado.');
        }
        const data = (await res.json()) as Personagem;
        setPersonagem(data);
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setCarregando(false);
      }
    }

    buscarDetalhes();
  }, [id]);

  if (carregando) {
    return <div className="loading">Carregando detalhes...</div>;
  }

  if (erro) {
    return <div className="erro">Erro: {erro}</div>;
  }

  if (!personagem) {
    return <div className="erro">Personagem não encontrado.</div>;
  }

  return (
    <div className="detalhe-personagem">
      <h2>{personagem.name}</h2>
      <div className="info-grid">
        <div className="info-item">
          <p><strong>Altura:</strong> {personagem.height} cm</p>
        </div>
        <div className="info-item">
          <p><strong>Massa:</strong> {personagem.mass} kg</p>
        </div>
        <div className="info-item">
          <p><strong>Cor do Cabelo:</strong> {personagem.hair_color}</p>
        </div>
        <div className="info-item">
          <p><strong>Cor da Pele:</strong> {personagem.skin_color}</p>
        </div>
        <div className="info-item">
          <p><strong>Cor dos Olhos:</strong> {personagem.eye_color}</p>
        </div>
        <div className="info-item">
          <p><strong>Ano de Nascimento:</strong> {personagem.birth_year}</p>
        </div>
        <div className="info-item">
          <p><strong>Gênero:</strong> {personagem.gender}</p>
        </div>
      </div>
    </div>
  );
}

export default DetalhePersonagem;
