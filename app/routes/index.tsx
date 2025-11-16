import { Link } from '@tanstack/react-router';
import { extrairId } from '../utils';
import type { Personagem, SwapiPeopleResponse } from '../types';
import { useState, useEffect } from 'react';

function Index() {
  const [personagens, setPersonagens] = useState<Personagem[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function buscarPersonagens() {
      try {
        setCarregando(true);
        const res = await fetch('https://swapi.dev/api/people/');
        if (!res.ok) {
          throw new Error('Não foi possível buscar os personagens.');
        }
        const data = (await res.json()) as SwapiPeopleResponse;
        setPersonagens(data.results);
      } catch (err) {
        setErro(err instanceof Error ? err.message : 'Erro desconhecido');
      } finally {
        setCarregando(false);
      }
    }

    buscarPersonagens();
  }, []);

  if (carregando) {
    return <div className="loading">Carregando a galáxia...</div>;
  }

  if (erro) {
    return <div className="erro">Erro: {erro}</div>;
  }

  return (
    <>
      <h2>Personagens</h2>
      <div className="lista-personagens">
        {personagens.map((personagem) => (
          <Link
            key={personagem.url}
            to={`/personagem/$id`}
            params={{ id: extrairId(personagem.url) }}
          >
            <div className="personagem-card">
              <h3>{personagem.name}</h3>
              <p>
                <strong>Altura:</strong> {personagem.height} cm
              </p>
              <p>
                <strong>Massa:</strong> {personagem.mass} kg
              </p>
              <p>
                <strong>Gênero:</strong> {personagem.gender}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Index;
