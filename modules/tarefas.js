const tarefas = [];
let proximoId = 1;

function adicionarTarefa(titulo, prioridade = 'media') {
    const novaTarefa = {
        id: proximoId++,
        titulo,
        prioridade,
        concluida: false,
        criadaEm: new Date().toISOString()
    };
    tarefas.push(novaTarefa);
    return novaTarefa;
}

function concluirTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = true;
        return tarefa;
    }
    return null;
}

function listarTarefas(concluida = null) {
    if (concluida === null) return tarefas;
    return tarefas.filter(t => t.concluida === concluida);
}

// Exportação usando CommonJS (conforme indicado na sua imagem)
module.exports = { adicionarTarefa, concluirTarefa, listarTarefas };