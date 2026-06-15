// Importações usando require (padrão CommonJS visto na imagem)
const { adicionarTarefa, concluirTarefa, listarTarefas } = require('./modules/tarefas');
const { tarefasPorPrioridade, gerarIdsTarefas, paginar } = require('./modules/geradores');

// 1. Criar dados de teste
adicionarTarefa('Configurar banco de dados', 'alta');
adicionarTarefa('Criar rotas da API', 'alta');
adicionarTarefa('Escrever testes unitários', 'media');
adicionarTarefa('Atualizar documentação', 'baixa');
adicionarTarefa('Deploy no servidor', 'alta');
adicionarTarefa('Revisar pull requests', 'media');

// 2. Concluir a primeira tarefa
concluirTarefa(1);

// 3. Testar Gerador de Prioridade
console.log('--- TAREFAS DE ALTA PRIORIDADE ---');
const todasAsTarefas = listarTarefas();
const geradorAlta = tarefasPorPrioridade(todasAsTarefas, 'alta');

for (const tarefa of geradorAlta) {
    console.log(`[${tarefa.prioridade.toUpperCase()}] ID: ${tarefa.id} - ${tarefa.titulo}`);
}

// 4. Testar Gerador de Paginação
console.log('\n--- TESTE DE PAGINAÇÃO ---');
const geradorPaginas = paginar(todasAsTarefas, 3);
console.log('Página 1:', geradorPaginas.next().value);
console.log('Página 2:', geradorPaginas.next().value);

// 5. Testar Desafio de IDs Infinitos
console.log('\n--- GERADOR DE IDS ÚNICOS ---');
const loopDeIds = gerarIdsTarefas('MUTANT');
for (let i = 0; i < 3; i++) {
    console.log('ID Sequencial:', loopDeIds.next().value);
}