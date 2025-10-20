// Gerenciador de tarefas - versão corrigida e mais robusta

let tarefas = [];

/**
 * Função anônima atribuída a variável para adicionar tarefas
 * (Requisito: função anônima)
 */
const adicionarTarefa = function(nome) {
  if (!nome || nome.trim() === "") {
    console.log("⚠️ Nome inválido. Tarefa não adicionada.");
    return false;
  }
  tarefas.push({ nome: nome.trim(), concluida: false });
  console.log(`✅ Tarefa adicionada: "${nome.trim()}"`);
  return true;
};

/**
 * Arrow function para listar tarefas (retorna string para exibir em prompt/alert)
 */
const listarTarefas = () => {
  if (tarefas.length === 0) {
    console.log("🗒️ Nenhuma tarefa cadastrada.");
    return "A lista está vazia.";
  }
  let texto = "📋 Lista de Tarefas:\n";
  for (let i = 0; i < tarefas.length; i++) {
    const t = tarefas[i];
    const status = t.concluida ? "✅" : "⏳";
    texto += `${i} - ${t.nome} [${status}]\n`;
  }
  console.log(texto);
  return texto;
};

/**
 * Função que recebe um callback e executa com tratamento de erro
 * (Requisito: função de callback)
 */
function gerenciarTarefas(callback) {
  try {
    // Se o callback precisar receber parâmetros, poderia ser modificado.
    return callback();
  } catch (err) {
    console.error("Erro ao executar operação:", err);
    return null;
  }
}

/* ----------------- Loop principal (interação com usuário) ----------------- */

let opcao;
do {
  opcao = prompt(
    "=== GERENCIADOR DE TAREFAS ===\n" +
    "1 - Adicionar tarefa\n" +
    "2 - Listar tarefas\n" +
    "3 - Remover tarefa\n" +
    "4 - Atualizar tarefa\n" +
    "5 - Concluir tarefa\n" +
    "6 - Sair\n" +
    "Escolha uma opção:"
  );

  // Se o usuário apertou Cancel no prompt, opcao será null -> tratar como sair
  if (opcao === null) {
    opcao = "6";
  }

  switch (opcao) {
    case "1": // Adicionar
      gerenciarTarefas(() => {
        const nome = prompt("Digite o nome da nova tarefa:");
        if (nome === null) return; // cancelou
        adicionarTarefa(nome);
      });
      break;

    case "2": // Listar
      gerenciarTarefas(() => {
        // listarTarefas retorna uma string pronta para exibição
        const output = listarTarefas();
        // Mostra em alert para o usuário (além do console)
        alert(output);
      });
      break;

    case "3": // Remover
      gerenciarTarefas(() => {
        if (tarefas.length === 0) {
          alert("A lista está vazia!");
          return;
        }
        const indiceRemover = prompt("Índices:\n" + listarTarefas() + "\nDigite o índice da tarefa que deseja remover:");
        if (indiceRemover === null) return;
        const idx = parseInt(indiceRemover, 10);
        if (isNaN(idx) || idx < 0 || idx >= tarefas.length) {
          alert("Índice inválido!");
          return;
        }
        const removida = tarefas.splice(idx, 1)[0];
        console.log(`❌ Tarefa removida: "${removida.nome}"`);
        alert(`Tarefa removida: "${removida.nome}"`);
      });
      break;

    case "4": // Atualizar
      gerenciarTarefas(() => {
        if (tarefas.length === 0) {
          alert("A lista está vazia!");
          return;
        }
        const indiceAtualizar = prompt("Índices:\n" + listarTarefas() + "\nDigite o índice da tarefa que deseja atualizar:");
        if (indiceAtualizar === null) return;
        const idx = parseInt(indiceAtualizar, 10);
        if (isNaN(idx) || idx < 0 || idx >= tarefas.length) {
          alert("Índice inválido!");
          return;
        }
        const novoNome = prompt(`Digite o novo nome para "${tarefas[idx].nome}":`);
        if (novoNome === null || novoNome.trim() === "") {
          alert("Nome inválido. Atualização cancelada.");
          return;
        }
        tarefas[idx].nome = novoNome.trim();
        console.log(`✏️ Tarefa atualizada no índice ${idx}: "${tarefas[idx].nome}"`);
        alert(`Tarefa atualizada para: "${tarefas[idx].nome}"`);
      });
      break;

    case "5": // Concluir
      gerenciarTarefas(() => {
        if (tarefas.length === 0) {
          alert("A lista está vazia!");
          return;
        }
        const indiceConcluir = prompt("Índices:\n" + listarTarefas() + "\nDigite o índice da tarefa que deseja marcar como concluída:");
        if (indiceConcluir === null) return;
        const idx = parseInt(indiceConcluir, 10);
        if (isNaN(idx) || idx < 0 || idx >= tarefas.length) {
          alert("Índice inválido!");
          return;
        }
        tarefas[idx].concluida = true;
        console.log(`🎯 Tarefa no índice ${idx} marcada como concluída: "${tarefas[idx].nome}"`);
        alert(`Tarefa marcada como concluída: "${tarefas[idx].nome}"`);
      });
      break;

    case "6":
      alert("👋 Saindo do gerenciador...");
      break;

    default:
      alert("Opção inválida. Escolha entre 1 e 6.");
  }

} while (opcao !== "6");
