function* tarefasPorPrioridade(tarefas, prioridade) {
    for (const tarefa of tarefas) {
        if (tarefa.prioridade === prioridade) {
            yield tarefa;
        }
    }
}

function* gerarIdsTarefas(prefixo = 'TASK') {
    let sequencia = 1;
    while (true) {
        yield `${prefixo}-${String(sequencia++).padStart(4, '0')}`;
    }
}

function* paginar(lista, porPagina = 3) {
    for (let i = 0; i < lista.length; i += porPagina) {
        yield lista.slice(i, i + porPagina);
    }
}

// Exportação usando CommonJS
module.exports = { tarefasPorPrioridade, gerarIdsTarefas, paginar };