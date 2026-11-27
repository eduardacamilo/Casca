import { useState } from 'react'
import { Bell, CalendarDays, FileText, Moon, Search, Star, Wallet } from '@/components/icons'
import { Bloco } from '@/pages/vitrine-ui'
import { BotaoLinkPerfil, BotaoPolegar, FabFechar } from './acoes'
import { ChipAssistivo, ChipFiltro, MarcadorBadge } from './chips'
import { CampoTextoLongo, DocumentoAnexado, EnvioArquivo } from './campos'

// Seções da vitrine: botões, chips e selos, campos de texto longo e envio de arquivo. Registradas em src/projetos/vitrines.ts.
const caixa = 'w-[360px] space-y-3 rounded-xl bg-white p-4'

export function VitrineBotoes() {
  const [noturno, setNoturno] = useState(false)
  const [polegar, setPolegar] = useState<'gostei' | 'nao-gostei' | null>('gostei')
  return <div className="space-y-6">
    <Bloco titulo="BotaoLinkPerfil (Button_Link_Profile)" nota="estados normal, selecionado, notificação (selo) e switch">
      <div className={caixa}>
        <BotaoLinkPerfil rotulo="Financeiro" icone={<Wallet />} onClick={() => {}} />
        <BotaoLinkPerfil rotulo="Documentos" icone={<FileText />} selecionado onClick={() => {}} />
        <BotaoLinkPerfil rotulo="Notificações" icone={<Bell />} selo={<MarcadorBadge valor={3} hierarquia="alerta" />} onClick={() => {}} />
        <BotaoLinkPerfil rotulo="Modo escuro" icone={<Moon />} interruptor={{ ligado: noturno, onChange: setNoturno }} />
      </div>
    </Bloco>
    <Bloco titulo="BotaoPolegar (Thumbs_Button) e FabFechar (Small FAB_Button_Close)">
      <div className="flex items-center gap-3 rounded-xl bg-white p-4">
        <BotaoPolegar tipo="gostei" ativo={polegar === 'gostei'} onClick={() => setPolegar(polegar === 'gostei' ? null : 'gostei')} />
        <BotaoPolegar tipo="nao-gostei" ativo={polegar === 'nao-gostei'} onClick={() => setPolegar(polegar === 'nao-gostei' ? null : 'nao-gostei')} />
        <FabFechar />
      </div>
    </Bloco>
  </div>
}

export function VitrineChips() {
  const [filtros, setFiltros] = useState<Record<string, boolean>>({ Pendentes: true })
  return <div className="space-y-6">
    <Bloco titulo="ChipAssistivo (Assistive_Chip)" nota="contorno (padrão) ou elevado">
      <div className="flex flex-wrap gap-2 rounded-xl bg-white p-4">
        <ChipAssistivo rotulo="Adicionar à agenda" icone={<CalendarDays />} />
        <ChipAssistivo rotulo="Favoritar" icone={<Star />} elevado />
        <ChipAssistivo rotulo="Sem ícone" />
      </div>
    </Bloco>
    <Bloco titulo="ChipFiltro (Filter_Chip)" nota="selecionado na cor principal com check; menu mostra a seta">
      <div className="flex flex-wrap gap-2 rounded-xl bg-white p-4">
        {['Pendentes', 'Concluídos', 'Cancelados'].map((f) => <ChipFiltro key={f} rotulo={f} selecionado={!!filtros[f]} onChange={(v) => setFiltros({ ...filtros, [f]: v })} />)}
        <ChipFiltro rotulo="Período" icone={<Search />} menu selecionado={false} onChange={() => {}} />
      </div>
    </Bloco>
    <Bloco titulo="MarcadorBadge (Badge_Marker)" nota="neutra, marca, alerta, sucesso e clara; sm, md e lg">
      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4">
        {(['neutra', 'marca', 'alerta', 'sucesso'] as const).map((h) => <MarcadorBadge key={h} valor={12} hierarquia={h} />)}
        <MarcadorBadge valor={5} tamanho="sm" hierarquia="alerta" /><MarcadorBadge valor={128} tamanho="lg" hierarquia="marca" /><MarcadorBadge icone={<Bell />} hierarquia="marca" />
        <span className="rounded-lg bg-primary p-2"><MarcadorBadge valor={4} hierarquia="clara" /></span>
      </div>
    </Bloco>
  </div>
}

export function VitrineCampos() {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('Texto muito curto')
  return <div className="space-y-6">
    <Bloco titulo="CampoTextoLongo (Textarea)" nota="Fill (#F2F4F6) ou Outline; rótulo dentro; legenda com contador; erro">
      <div className="flex flex-wrap gap-4">
        <div className={caixa}><CampoTextoLongo rotulo="Descreva sua solicitação" valor={texto} onChange={setTexto} placeholder="Conte o que aconteceu" apoio="Seja breve e objetivo" limite={240} /></div>
        <div className={caixa}><CampoTextoLongo rotulo="Justificativa" tipo="outline" valor={erro} onChange={setErro} erro={erro.length < 20 ? 'Escreva pelo menos 20 caracteres' : undefined} limite={120} /></div>
      </div>
    </Bloco>
    <Bloco titulo="EnvioArquivo e DocumentoAnexado (Upload_File, Upload_Document)" nota="o envio é simulado no navegador; o progresso usa o rosa Secondary">
      <div className="flex flex-wrap gap-4">
        <div className="w-[360px] rounded-xl bg-white p-4"><EnvioArquivo /></div>
        <div className={caixa}><DocumentoAnexado nome="historico-escolar.pdf" tamanho="320 KB" onBaixar={() => {}} /><DocumentoAnexado nome="foto-3x4.jpg" tamanho="1,2 MB" tipo="imagem" progresso={60} onRemover={() => {}} /></div>
      </div>
    </Bloco>
  </div>
}
