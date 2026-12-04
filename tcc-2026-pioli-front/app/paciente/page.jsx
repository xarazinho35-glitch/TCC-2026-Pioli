"use client";
import { useEffect, useState } from "react";
import { api, fmtData } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import Protegido from "@/components/Protegido";
import { StatusBadge } from "@/components/Campo";
import Link from "next/link";

function Area() {
  const { usuario } = useAuth();
  const [lista, setLista] = useState(null);
  const [erro, setErro] = useState("");
  const carregar = () => api("/agendamentos/meus").then(setLista).catch((e) => setErro(e.message));
  useEffect(() => { carregar(); }, []);

  async function cancelar(id) {
    if (!confirm("Cancelar esta solicitação?")) return;
    try { await api(`/agendamentos/${id}/cancelar`, { method: "PATCH" }); carregar(); } catch (e) { setErro(e.message); }
  }
  return (
    <div className="container pagina">
      <h2>Olá, {usuario?.nome}</h2>
      <p style={{ marginBottom: "1rem" }}>{usuario?.email}</p>
      <div className="acoes" style={{ marginBottom: "1.5rem" }}><Link href="/agendar" className="btn">Nova solicitação</Link></div>
      <h3 style={{ marginBottom: ".8rem" }}>Minhas solicitações</h3>
      {erro && <p className="erro" role="alert">{erro}</p>}
      {!lista ? <p className="aviso">Carregando…</p> : lista.length === 0 ? <p className="aviso">Você ainda não solicitou nenhuma consulta.</p> : (
        <div className="grade">
          {lista.map((a) => (
            <article className="cartao" key={a.id}>
              <h3>{a.procedimento?.nome || "Consulta"}</h3>
              <p>{fmtData(a.data)} às {a.horario}</p>
              <StatusBadge status={a.status} />
              {["pendente", "confirmado"].includes(a.status) && <p><button className="link" onClick={() => cancelar(a.id)}>Cancelar</button></p>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
export default function Paciente() { return <Protegido perfil="paciente"><Area /></Protegido>; }
