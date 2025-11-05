import "./styles.css";

export function TarefaList({ tarefas, atualizarTarefas }) {
  const toggleConcluida = async (tarefa) => {
    try {
      const response = await fetch(
        `http://localhost:3333/api/tarefas/${tarefa.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: !tarefa.status }),
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao deletar tarefa");
      }

      const data = await response.json()
      atualizarTarefas(data.tarefa);
    } catch (error) {
      console.log(error);
    }
  };

  const deletarTarefa = async (id) => {
    //await fetch
    try {
      const response = await fetch(`http://localhost:3333/api/tarefas/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erro ao deletar tarefa");
      }

      atualizarTarefas(id, 'delete');// ESTADO QUE ATUALIZADA A TAREFA E ESTÁ NO APP.JSX
    } catch (error) {
      console.log(error);
    }
    console.log(id);
  };

  return (
    <ul className="tarefa-list">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className={`tarefa-item ${tarefa.status ? "concluida" : ""}`}
        >
          <div className="tarefa-header">
            <h3>{tarefa.titulo}</h3>
            <span className="tarefa-status">
              {tarefa.status ? "Concluída🫡" : "Pendente😓"}
            </span>
          </div>

          <p className="tarefa-descricao">{tarefa.descricao}</p>
          <p className="tarefa-data">{tarefa.data_prazo}</p>

          <div className="tarefa-actions">
            <button
              className="btn-concluir"
              onClick={() => toggleConcluida(tarefa)}
            >
              {tarefa.status ? "Desmarcar" : "Concluir"}
            </button>
            <button
              className="btn-deletar"
              onClick={() => deletarTarefa(tarefa.id)}
            >
              Deletar
            </button>

            <button className="btn-atualizar">
              Editar Tarefa
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
