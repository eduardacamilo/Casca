import type { IdCenario } from '../desempenho/dados'
import imagemFinal from '../../design-system/ilustracoes/img/certificados/certificado-final.png'
import imagemEvento from '../../design-system/ilustracoes/img/certificados/participacao-de-evento.png'

// Certificados do estudante por curso (Figma ↳ Estudante › Certificados, nó 96862:7293). O primeiro curso usa o
// quadro do Figma (SENAI - Técnico em Desenvolvimento de Sistemas, Certificado Final e Participação de Evento); os
// outros cursos do perfil (os mesmos do Desempenho, cursosDoPerfil) têm dados plausíveis, um deles sem certificados.
export type Certificado = { id: string; titulo: string; data: string; tamanho: string; imagem: string }
export type CursoCertificados = { curso: string; detalhe: string; certificados: Certificado[] }

const final: Certificado = { id: 'final', titulo: 'Certificado Final', data: '01/09/2024', tamanho: '150 KB', imagem: imagemFinal }
const evento: Certificado = { id: 'evento', titulo: 'Participação de Evento', data: '15/10/2024', tamanho: '130 KB', imagem: imagemEvento }

export const certificadosPorCurso: Record<IdCenario, CursoCertificados> = {
  tecnico: { curso: 'SENAI - Técnico em Desenvolvimento de Sistemas', detalhe: 'T DESI 2023/1 N1- 123123123', certificados: [final, evento] },
  'tecnico-conceito': { curso: 'SENAI - Técnico em Eletromecânica', detalhe: 'T TELM 2024/1 M1- 1809591', certificados: [{ ...final, data: '12/07/2024', tamanho: '148 KB' }] },
  competencia: { curso: 'SENAI - Técnico em Automação Industrial', detalhe: 'T TAUT 2024/1 M1- 1809592', certificados: [] },
  'ensino-medio': { curso: 'SESI - Ensino Médio Integrado', detalhe: 'EM EMDS 2024/1 M2- 1775527', certificados: [{ ...evento, data: '22/08/2024', tamanho: '128 KB' }] },
  'jovem-aprendiz': { curso: 'SENAI - Assistente em Processos de Gestão e Controle de Materiais', detalhe: 'AI AIAC 2024/2 V1- 2016092', certificados: [] },
  graduacao: { curso: 'UniSENAI - Superior de Tecnologia em Análise e Desenvolvimento de Sistemas', detalhe: 'ST SADS 2009/2 N1- 1141766', certificados: [{ ...final, data: '18/12/2012', tamanho: '152 KB' }, evento] },
  indice: { curso: 'UniSENAI - Engenharia Mecânica', detalhe: 'GR ENGM 2021/1 N1- 1775527', certificados: [{ ...evento, data: '03/05/2024', tamanho: '131 KB' }] },
}
