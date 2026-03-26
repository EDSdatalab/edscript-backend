import axios from 'axios';

export async function buscarJogosDeFutebol() {
  const resposta = await axios.get('https://api.b365api.com/v1/events/upcoming', {
    params: { 
      sport_id: 1, 
      token: process.env.API_TOKEN 
    }
  });

  if (!resposta.data.results) return [];

  const regioesPermitidas = [
    // América do Sul
    'brazil', 'brasil', 'argentina', 'colombia', 'chile', 
    'peru', 'uruguay', 'uruguai', 'ecuador', 'equador', 
    'paraguay', 'paraguai', 'bolivia', 'venezuela', 
    'libertadores', 'sudamericana', 'sul-americana', 'copa america',

    // Europa
    'england', 'inglaterra', 'spain', 'espanha', 'germany', 'alemanha',
    'italy', 'italia', 'france', 'frança', 'portugal', 'netherlands', 'holanda',
    'uefa', 'champions', 'europa league', 'euro', 'premier', 'la liga', 'serie a',

    // Ásia
    'japan', 'japão', 'south korea', 'coreia', 'saudi arabia', 'arábia',
    'china', 'australia', 'qatar', 'catar', 'afc', 'asian', 'asia', 'j-league'
  ];

 
  const apenasJogosPermitidos = resposta.data.results.filter((evento: any) => {
    const nomeLiga = evento.league.name.toLowerCase();
    const timeCasa = evento.home.name.toLowerCase();
    const timeFora = evento.away.name.toLowerCase();
    

    const isEsports = nomeLiga.includes('esoccer') || 
                      nomeLiga.includes('esports') || 
                      nomeLiga.includes('gt leagues') ||
                      nomeLiga.includes('cyber');
                      
    if (isEsports) return false;


    const ligaPermitida = regioesPermitidas.some(palavra => nomeLiga.includes(palavra));
    
    const selecaoPermitida = regioesPermitidas.some(palavra => 
      timeCasa.includes(palavra) || timeFora.includes(palavra)
    );

    return ligaPermitida || selecaoPermitida;
  }).slice(0, 10);

  
  const formatarOdd = (valor: string | number) => {
    const numero = Number(valor);
    return isNaN(numero) ? '-' : numero.toFixed(2); 
  };

  
  const jogosComOddsReais = await Promise.all(apenasJogosPermitidos.map(async (evento: any) => {
    let oddsCasa = '1.95';
    let oddsEmpate = '3.10';
    let oddsFora = '4.00';

    try {
      const respostaOdds = await axios.get('https://api.b365api.com/v1/event/odds', {
        params: { token: process.env.API_TOKEN, event_id: evento.id }
      });

      const oddsData = respostaOdds.data?.results;
      
      if (oddsData) {
        const historicoOdds365 = oddsData['1_1'];
        if (historicoOdds365 && historicoOdds365.length > 0) {
          const oddAtual = historicoOdds365[0];
          oddsCasa = oddAtual.home_od || oddsCasa;
          oddsEmpate = oddAtual.draw_od || oddsEmpate;
          oddsFora = oddAtual.away_od || oddsFora;
        } else {
          const primeiraCasaDisponivel = Object.keys(oddsData)[0];
          if (primeiraCasaDisponivel && oddsData[primeiraCasaDisponivel].length > 0) {
            const oddAtualFallback = oddsData[primeiraCasaDisponivel][0];
            oddsCasa = oddAtualFallback.home_od || oddsCasa;
            oddsEmpate = oddAtualFallback.draw_od || oddsEmpate;
            oddsFora = oddAtualFallback.away_od || oddsFora;
          }
        }
      }
    } catch (erro) {
      console.log(`⚠️ Odds ainda indisponíveis para o jogo ${evento.id}`);
    }

    const dataObj = new Date(Number(evento.time) * 1000);
    
    const diaMes = dataObj.toLocaleDateString('pt-BR', { 
      day: '2-digit', 
      month: '2-digit' 
    });
    
    const horaMinuto = dataObj.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    return {
      id: evento.id,
      dataHora: `${diaMes} às ${horaMinuto}`, 
      campeonato: evento.league.name,
      casa: { nome: evento.home.name, image_id: evento.home.image_id },
      fora: { nome: evento.away.name, image_id: evento.away.image_id },
      odds: { 
        casa: formatarOdd(oddsCasa), 
        empate: formatarOdd(oddsEmpate), 
        fora: formatarOdd(oddsFora) 
      }
    };
  }));

  return jogosComOddsReais;
}