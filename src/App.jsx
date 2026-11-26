import { useEffect, useState } from "react";

const URL = "https://parseapi.back4app.com/classes/Tarefa";
const headers = {
  "X-Parse-Application-Id": import.meta.env.VITE_APP_ID,
  "X-Parse-REST-API-Key": import.meta.env.VITE_REST_KEY,
};

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState("");

  useEffect(() => {
    fetch(URL, { headers })
      .then((res) => res.json())
      .then((dados) => setTarefas(dados.results || []));
  }, []);

  function adicionarTarefa(e) {
    e.preventDefault();
    if (!titulo.trim()) return;

    fetch(URL, {
      method: "POST",
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ titulo }),
    })
      .then((res) => res.json())
      .then((criada) => {
        setTarefas([...tarefas, { objectId: criada.objectId, titulo }]);
        setTitulo("");
      });
  }

  function removerTarefa(id) {
    fetch(`${URL}/${id}`, {
      method: "DELETE",
      headers,
    }).then(() => {
      setTarefas(tarefas.filter((t) => t.objectId !== id));
    });
  }

  return (
    <main>
      <h1>Lista de Tarefas</h1>

      <form onSubmit={adicionarTarefa}>
        <input
          type="text"
          placeholder="Nova tarefa..."
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {tarefas.map((t) => (
          <li key={t.objectId}>
            {t.titulo}{" "}
            <button type="button" onClick={() => removerTarefa(t.objectId)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}