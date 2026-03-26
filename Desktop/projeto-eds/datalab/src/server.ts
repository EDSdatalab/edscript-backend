import Fastify from 'fastify';
import cors from '@fastify/cors';
import dotenv from 'dotenv';
import { jogosRoutes } from './routes/jogos.routes.js';

dotenv.config();

const fastify = Fastify({ logger: true });

fastify.register(cors, {
  origin: 'http://localhost:3000',
  methods: ['GET']
});

fastify.register(jogosRoutes);

const start = async () => {
  try {
    const address = await fastify.listen({ port: 3001, host: '0.0.0.0' });
    console.log('--------------------------------------------');
    console.log(`SERVIDOR ATIVO EM: ${address}`);
    console.log('Arquitetura limpa (MVC) a funcionar!');
    console.log('--------------------------------------------');
  } catch (err) {
    console.error('ERRO CRÍTICO AO INICIAR O SERVIDOR:');
    console.error(err);
    process.exit(1);
  }
};

start();