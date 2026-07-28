"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

function formatarTelefone(valor) {
  const n = valor.replace(/\D/g, "").slice(0, 11);

  if (n.length <= 2) return n;

  if (n.length <= 7)
    return `(${n.slice(0, 2)}) ${n.slice(2)}`;

  if (n.length <= 10)
    return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;

  return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
}

export default function Home() {

  const router = useRouter();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [mensagem, setMensagem] = useState("");

  const valido = useMemo(() => {
    return (
      nome.trim().length >= 3 &&
      telefone.replace(/\D/g, "").length >= 10
    );
  }, [nome, telefone]);

  function continuar(e) {
    e.preventDefault();

    if (!valido) {
      setMensagem("Preencha seu nome e telefone corretamente.");
      return;
    }

    sessionStorage.setItem("nome", nome);
    sessionStorage.setItem("telefone", telefone);

    router.push("/camera");
  }

  return (
    <main className="pagina">

      <section className="painel">

        <header className="cabecalho">

          <div className="marca">
            <span className="selo">80 ANOS</span>
            <strong>SESI</strong>
          </div>

          <div className="titulo">
            <span>MURAL VIVO</span>
            <h1>Você faz parte dessa história.</h1>
          </div>

        </header>

        <form className="formulario" onSubmit={continuar}>

          <div className="etapa">
            ETAPA 1 DE 3
          </div>

          <label>Seu nome</label>

          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome"
            autoComplete="name"
            autoFocus
          />

          <label>Telefone</label>

          <input
            type="tel"
            value={telefone}
            onChange={(e) =>
              setTelefone(formatarTelefone(e.target.value))
            }
            placeholder="(68) 99999-9999"
            autoComplete="tel"
            inputMode="numeric"
          />

          <button type="submit" disabled={!valido}>
            CONTINUAR
          </button>

          {mensagem && (
            <p className="mensagem">
              {mensagem}
            </p>
          )}

        </form>

        <footer>
          Seus dados serão usados somente para esta experiência.
        </footer>

      </section>

    </main>
  );
}