const dicionario = [
  { termo: 'Acórdão', desc: 'Decisão tomada por vários juízes em um tribunal.' },
  { termo: 'Acórdão Recorrido', desc: 'Decisão que está sendo contestada por recurso.' },
  { termo: 'Ação', desc: 'Direito de pedir algo ao Judiciário.' },
  { termo: 'Ação Civil Pública', desc: 'Processo para defender interesses da sociedade.' },
  { termo: 'Ação Penal', desc: 'Processo para julgar crimes.' },
  { termo: 'Ação Rescisória', desc: 'Ação para desfazer decisão já final.' },
  { termo: 'Admissibilidade', desc: 'Análise se o recurso pode ser aceito.' },
  { termo: 'Advogado', desc: 'Profissional que defende as partes.' },
  { termo: 'Agravo de Instrumento', desc: 'Recurso contra decisão no meio do processo.' },
  { termo: 'Alegações Finais', desc: 'Última fala das partes antes da decisão.' },
  { termo: 'Alvará Judicial', desc: 'Autorização do juiz para pagamento ou ato.' },
  { termo: 'Amicus Curiae', desc: 'Pessoa que ajuda o juiz com informações.' },
  { termo: 'Apelação', desc: 'Recurso contra a sentença.' },
  { termo: 'Arguição', desc: 'Ato de levantar uma questão no processo.' },
  { termo: 'Arresto', desc: 'Bloqueio de bens para garantir pagamento.' },
  { termo: 'Assédio', desc: 'Conduta que causa humilhação ou constrangimento.' },
  { termo: 'Audiência', desc: 'Momento em que juiz ouve as partes.' },
  { termo: 'Autos', desc: 'Conjunto de documentos do processo.' },
  { termo: 'Autor', desc: 'Quem entra com o processo.' },
  { termo: 'Bens', desc: 'Coisas de valor que podem ser objeto de direito.' },
  { termo: 'Carta Precatória', desc: 'Pedido de um juiz para outro juiz.' },
  { termo: 'Citação', desc: 'Aviso oficial ao réu sobre o processo.' },
  { termo: 'Coisa Julgada', desc: 'Decisão que não pode mais mudar.' },
  { termo: 'Colegiado', desc: 'Grupo de juízes decidindo juntos.' },
  { termo: 'Competência', desc: 'Define qual juiz pode julgar o caso.' },
  { termo: 'Conclusos', desc: 'Processo está com o juiz para decisão.' },
  { termo: 'Conciliação', desc: 'Tentativa de acordo entre as partes.' },
  { termo: 'Contestação', desc: 'Defesa do réu no processo.' },
  { termo: 'Contrato', desc: 'Acordo entre partes com validade legal.' },
  { termo: 'Custas Processuais', desc: 'Taxas para movimentar o processo.' },
  { termo: 'Dano Moral', desc: 'Indenização por sofrimento ou humilhação.' },
  { termo: 'Dano Material', desc: 'Prejuízo financeiro sofrido.' },
  { termo: 'Decadência', desc: 'Perda de um direito pelo tempo.' },
  { termo: 'Decisão Interlocutória', desc: 'Decisão no meio do processo.' },
  { termo: 'Decisão Liminar', desc: 'Decisão urgente antes do final.' },
  { termo: 'Decisão Monocrática', desc: 'Decisão de um único juiz.' },
  { termo: 'Defesa', desc: 'Resposta do réu ao processo.' },
  { termo: 'Despacho', desc: 'Movimento do juiz sem decidir.' },
  { termo: 'Distribuição', desc: 'Envio do processo a um juiz.' },
  { termo: 'Efeito Devolutivo', desc: 'Leva o caso para outro juiz analisar.' },
  { termo: 'Efeito Suspensivo', desc: 'Suspende a decisão temporariamente.' },
  { termo: 'Embargos de Declaração', desc: 'Pedido para corrigir decisão.' },
  { termo: 'Execução', desc: 'Cumprimento da decisão judicial.' },
  { termo: 'Extinção do Processo', desc: 'Fim do processo sem decisão de mérito.' },
  { termo: 'Fórum', desc: 'Local onde funcionam os tribunais.' },
  { termo: 'Habeas Corpus', desc: 'Pedido para garantir liberdade.' },
  { termo: 'Homologação', desc: 'Confirmação de um ato pelo juiz.' },
  { termo: 'Impedimento', desc: 'Quando o juiz não pode atuar no caso.' },
  { termo: 'Indenização', desc: 'Valor pago por prejuízo causado.' },
  { termo: 'Inquérito', desc: 'Investigação inicial de um crime.' },
  { termo: 'Instância', desc: 'Nível do julgamento.' },
  { termo: 'Interlocutória', desc: 'Decisão durante o processo.' },
  { termo: 'Intimação', desc: 'Aviso oficial sobre atos do processo.' },
  { termo: 'Juiz', desc: 'Quem decide o processo.' },
  { termo: 'Jurisprudência', desc: 'Decisões usadas como base.' },
  { termo: 'Legitimidade', desc: 'Quem pode entrar com ação.' },
  { termo: 'Liminar', desc: 'Decisão rápida e provisória.' },
  { termo: 'Litigante', desc: 'Pessoa que participa do processo.' },
  { termo: 'Mandado', desc: 'Ordem judicial.' },
  { termo: 'Mandado de Segurança', desc: 'Protege direito contra abuso.' },
  { termo: 'Mérito', desc: 'Parte principal da decisão.' },
  { termo: 'Notificação', desc: 'Aviso formal sobre processo.' },
  { termo: 'Ordem Judicial', desc: 'Determinação do juiz.' },
  { termo: 'Partes', desc: 'Pessoas envolvidas no processo.' },
  { termo: 'Penhora', desc: 'Bloqueio de bens para pagar dívida.' },
  { termo: 'Perícia', desc: 'Análise técnica feita por especialista.' },
  { termo: 'Petição', desc: 'Documento enviado ao juiz.' },
  { termo: 'Petição Inicial', desc: 'Início do processo.' },
  { termo: 'Plenário', desc: 'Reunião com todos os juízes.' },
  { termo: 'Precedente', desc: 'Decisão usada como exemplo.' },
  { termo: 'Preclusão', desc: 'Perda de direito por prazo.' },
  { termo: 'Prescrição', desc: 'Perda do direito de cobrar algo.' },
  { termo: 'Processo', desc: 'Conjunto de atos para resolver conflito.' },
  { termo: 'Recurso', desc: 'Pedido para mudar decisão.' },
  { termo: 'Réu', desc: 'Quem responde ao processo.' },
  { termo: 'Relator', desc: 'Juiz que analisa primeiro.' },
  { termo: 'Revisor', desc: 'Juiz que revisa o processo.' },
  { termo: 'Sentença', desc: 'Decisão final do juiz.' },
  { termo: 'Sessão', desc: 'Reunião de julgamento.' },
  { termo: 'Sucumbência', desc: 'Quem perde paga custos.' },
  { termo: 'Súmula', desc: 'Resumo do entendimento do tribunal.' },
  { termo: 'Testemunha', desc: 'Pessoa que presta depoimento.' },
  { termo: 'Trânsito em Julgado', desc: 'Decisão final sem recurso.' },
  { termo: 'Tribunal', desc: 'Órgão que julga processos.' },
  { termo: 'Turma', desc: 'Grupo de juízes.' },
  { termo: 'Vara', desc: 'Local onde o juiz atua.' },
  { termo: 'Voto', desc: 'Opinião do juiz no julgamento.' }
];

const listaUl = document.getElementById('lista-termos');
const inputPesquisa = document.getElementById('input-pesquisa');
const displayVazio = document.getElementById('vazio');
const displayConteudo = document.getElementById('conteudo-termo');
const tituloTermo = document.getElementById('titulo-termo');
const textoTermo = document.getElementById('texto-termo');
let termoAtivo = null;

function mostrarTermo(item) {
  termoAtivo = item.termo;
  displayVazio.style.display = 'none';
  displayConteudo.style.display = 'block';
  displayConteudo.classList.remove('is-hidden');
  displayConteudo.classList.add('is-visible');
  tituloTermo.textContent = item.termo;
  textoTermo.textContent = item.desc;
}

function renderizarLista(filtro = '') {
  const filtroNormalizado = filtro.trim().toLowerCase();
  listaUl.innerHTML = '';

  const termosFiltrados = dicionario.filter((item) =>
    item.termo.toLowerCase().includes(filtroNormalizado)
  );

  if (termosFiltrados.length === 0) {
    const itemVazio = document.createElement('li');
    itemVazio.className = 'tradutor-empty-state';
    itemVazio.textContent = 'Nenhum termo encontrado.';
    listaUl.appendChild(itemVazio);
    return;
  }

  termosFiltrados.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'item-termo';
    if (termoAtivo === item.termo) {
      li.classList.add('is-active');
    }

    li.innerHTML = `<strong>${item.termo}</strong>`;
    li.addEventListener('click', () => {
      document.querySelectorAll('.item-termo').forEach((elemento) => {
        elemento.classList.remove('is-active');
      });

      li.classList.add('is-active');
      mostrarTermo(item);
    });

    listaUl.appendChild(li);
  });
}

inputPesquisa.addEventListener('input', (evento) => {
  const valor = evento.target.value;
  renderizarLista(valor);
});

renderizarLista();
