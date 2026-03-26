import type { FastifyInstance } from 'fastify';
import { buscarJogosDeFutebol } from '../services/betapi.service.js';

export async function jogosRoutes(fastify: FastifyInstance) {
  

  fastify.get('/api/eventos-ao-vivo', async (request, reply) => {
    console.log("1. Pedido recebido do Front-end (Jogos ao Vivo)...");

    try {
      const jogos = await buscarJogosDeFutebol();
      
      if (jogos.length === 0) {
        console.log("Nenhum jogo de futebol real disponível agora.");
        return reply.send({ sucesso: true, dados: [], msg: "Nenhum jogo disponível na API agora" });
      }

      console.log(`2. Enviando ${jogos.length} jogos de FUTEBOL REAL para o Front-end.`);
      return reply.send({ sucesso: true, dados: jogos });
      
    } catch (erro) {
      console.error("ERRO NA ROTA DE JOGOS:", erro);
      return reply.status(500).send({ sucesso: false, erro: "Falha na conexão com a API" });
    }
  });

  fastify.get('/api/ligas-populares', async (request, reply) => {
    console.log("-> Pedido recebido do Front-end (Ligas Populares)...");
    
    try {
      const ligasPopulares = [
        { id: '1324', nome: 'Brasileirão Série A', cc: 'br' }, 
        { id: '17', nome: 'Premier League', cc: 'gb-eng' }, 
        { id: '9', nome: 'La Liga', cc: 'es' }, 
        { id: '8', nome: 'Champions League', cc: 'eu' }, 
        { id: '34', nome: 'Serie A Italiana', cc: 'it' }, 
        { id: '1336', nome: 'Campeonato Pernambucano', cc: 'br' } 
      ];

      return reply.send({
        sucesso: true,
        dados: ligasPopulares
      });

    } catch (error) {
      console.error("Erro ao enviar ligas populares:", error);
      return reply.status(500).send({ 
        sucesso: false, 
        mensagem: 'Erro interno no servidor' 
      });
    }
  });
}