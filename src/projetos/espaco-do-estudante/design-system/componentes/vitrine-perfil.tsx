import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Bloco } from '@/pages/vitrine-ui'
import IconConta from '~icons/material-symbols/account-circle'
import IconLua from '~icons/material-symbols/dark-mode-rounded'
import avatar from '../ilustracoes/img/perfil/avatar-talya.png'
import { CabecalhoPerfil, FolhaTexto, GrupoLinks, InterruptorEduca, LinhaInterruptor, LinksPerfil } from './perfil'
// Seção da vitrine: componentes do Perfil (registrada em src/projetos/vitrines.ts).
export function VitrinePerfil() {
  const [ligado, setLigado] = useState(false)
  const [folha, setFolha] = useState(false)
  return <div className="flex flex-col gap-6">
    <Bloco titulo="CabecalhoPerfil e CartaoMatricula" nota="avatar 120px, nome, e-mail e matrículas com copiar (Container_Curso_Matricula)">
      <div className="w-[360px] overflow-hidden rounded-xl"><CabecalhoPerfil nome="Talya Fernandes" email="talya.fernandes@sc.senai.br" avatar={avatar} matriculas={[{ curso: 'Técnico em Desenvolvimento de Sistemas', numero: '1809590' }, { curso: 'Ensino médio', numero: '1744484' }]} /></div>
    </Bloco>
    <Bloco titulo="GrupoLinks, LinhaInterruptor, InterruptorEduca e FolhaTexto" nota="Button_Link_Profile com ícones #15161F, Switch M3 52×32 e Modal sheet termos de uso">
      <div className="w-[360px] space-y-3 rounded-xl bg-[#F2F4F6] p-4">
        <LinksPerfil links={[{ id: 'a', rotulo: 'Dados pessoais', icone: <IconConta className="text-[#15161F]" />, onClick: () => undefined }]} />
        <GrupoLinks><LinhaInterruptor rotulo="Tema escuro" icone={<IconLua className="text-[#15161F]" />} ligado={ligado} onChange={setLigado} /></GrupoLinks>
        <div className="flex items-center gap-3"><InterruptorEduca ligado={false} onChange={() => undefined} rotulo="Desligado" /><InterruptorEduca ligado onChange={() => undefined} rotulo="Ligado" /><Button variant="outline" onClick={() => setFolha(true)}>Folha de texto</Button></div>
      </div>
      <FolhaTexto aberto={folha} onFechar={() => setFolha(false)} titulo="Aviso Legal - Download de fotos" paragrafos={['Os pais ou representantes legais do aluno, menor de idade, ao fazerem o download de foto disponibilizada na Agenda Digital, manifestam a concordância no tratamento da imagem para uso pessoal e não comercial.']} />
    </Bloco>
  </div>
}
