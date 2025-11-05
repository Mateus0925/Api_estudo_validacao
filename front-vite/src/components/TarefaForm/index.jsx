import "./styles.css";
import { useState } from "react";

export function TarefaForm({ onNovaTarefa }) {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataPrazo, setDataPrazo] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(titulo, descricao, dataPrazo);

    const tarefa = {
      titulo: titulo,
      descricao: descricao,
      data_prazo: dataPrazo,
    };

    try {
      const response = await fetch("http://localhost:3333/api/tarefas", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tarefa),
      });

      const data = await response.json();
      console.log(data);
      if (response.ok) {
        alert("Tarefa Cadastrada");
        onNovaTarefa(data.novaTarefa);
        setTitulo("");
        setDescricao("");
        setDataPrazo("");
      } else {
        alert(`Erro: ${data.message}`);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className="form-tarefa" onSubmit={handleSubmit}>
      <h3>Cadastro de Atividade</h3>
      <label htmlFor="titulo">Título da Tarefa</label>
      <input
        type="text"
        id="titulo"
        name="titulo"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="EX..: Estudar REACT"
      />

      <label htmlFor="descricao">Descreva sua Tarefa</label>
      <textarea
        name="descricao"
        id="descricao"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="O que é preciso para realizar a tarefa "
      ></textarea>

      <label htmlFor="data_prazo">Defina uma data limite</label>
      <input
        type="date"
        name="data_prazo"
        id="data_prazo"
        value={dataPrazo}
        onChange={(e) => setDataPrazo(e.target.value)}
      />

      <input type="submit" value="Cadastrar Tarefa" />
    </form>
  );
}
