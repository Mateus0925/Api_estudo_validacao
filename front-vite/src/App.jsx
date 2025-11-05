import { useEffect, useState } from "react";
import "./App.css";
import { TarefaForm } from "./components/TarefaForm";
import { TarefaList } from "./components/TarefaList";
import { Header } from "./components/ui/Header";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTarefa = async () => {
      try {
        const response = await fetch("http://localhost:3333/api/tarefas");
        if (!response.ok) {
          throw new Error("Erro ao buscar tarefas");
        }
        const data = await response.json();
        setTarefas(data.tarefas);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTarefa();
  }, []);

  const adicionarTarefa = (novaTarefa) => {
    setTarefas((prev) => [...prev, novaTarefa]);
  };

  const atualizarTarefas = (alteracao, tipo) => {
    if (tipo === "delete") {
      setTarefas((prev) => prev.filter((t) => t.id !== alteracao));
    } else {
      setTarefas((prev) =>
        prev.map((t) => (t.id === alteracao.id ? alteracao : t))
      );
    }
  };

  if (loading) {
    return <p>Carregando tarefas...</p>;
  }
  if (error) {
    return <p>Erro: {error}</p>;
  }

  return (
    <div className="container">
      <Header />

      <main>
        <TarefaForm onNovaTarefa={adicionarTarefa} />
        <TarefaList tarefas={tarefas} atualizarTarefas={atualizarTarefas} />
      </main>
    </div>
  );
}

export default App;
