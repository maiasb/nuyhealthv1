// Condições do aparelho, lidas uma vez ao abrir a página (como na versão estática).
// Na pré-renderização do build (Node, sem window) valem false; por isso só decidem algo dentro de efeitos,
// nunca o HTML do primeiro render (senão o HTML do build não bate com o do navegador na hidratação).
export const noNavegador = typeof window !== 'undefined';
const consulta = (q: string) => noNavegador && matchMedia(q).matches;
export const reduz = consulta('(prefers-reduced-motion: reduce)');
export const celular = consulta('(max-width: 767px)');
// Vídeos de fundo dos esportes: no celular, a versão de 540p (~1,2 MB) no lugar da de 720p (~5 MB),
// que demorava demais na rede móvel e parecia não carregar
export const videoEsporte = (nome: 'ciclismo' | 'corrida' | 'natacao' | 'volei') => `video/esportes/${nome}${celular ? '-cel' : ''}.mp4`;
// celular e tablet: menos animação presa à rolagem
export const leve = consulta('(max-width: 1023px), (pointer: coarse)');
// aparelhos fracos (poucos núcleos, pouca memória ou economia de dados) ficam sem as fibras
const nav = (noNavegador ? navigator : {}) as Partial<Navigator> & { deviceMemory?: number; connection?: { saveData?: boolean } };
export const fraco = (nav.hardwareConcurrency || 8) <= 2 || (nav.deviceMemory || 8) <= 2 || !!nav.connection?.saveData;

// Idioma de movimento NUY (o mesmo do site original)
// entra: power4.out é o equivalente GSAP do cubic-bezier(.23,1,.32,1) do CSS (ease-out forte, guia de Emil Kowalski)
export const MOV = { entra: 'power4.out', sai: 'power2.in', troca: 'power3.inOut', micro: .16, base: .4, grande: .8, passo: .06, linha: .1, desloca: 16 };

// Links das lojas e do login (o cliente vai enviar). Enquanto forem '#', ficam como "Em breve".
export const LINKS_APP = { ios: '#', android: '#' } as const;
export const LOGIN_URL = '#';

// Redes sociais da NUY Health (e-mail do Mário, 03/12/2026). Endereço vazio: o ícone aparece sem link.
export const REDES = {
  instagram: 'https://www.instagram.com/somosnuy/',
  facebook: 'https://www.facebook.com/profile.php?id=61596758797144',
  tiktok: 'https://www.tiktok.com/@nuyhealth',
  youtube: 'https://www.youtube.com/@somosnuy',
};
