"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Protegido from "@/components/Protegido";
import Campo from "@/components/Campo";

function Form() {
  const [procs, setProcs] = useState([]);
  const [f, setF] = useState({ procedimentoId: "", data: "", horario: "", telefone: "", observacoes: "" });
  const [erro, setErro] = useState("");
  const [env, setEnv] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => { api("/procedimentos").then(setProcs).catch(() => {}); }, []);

  async function enviar(e) {
    e.preventDefault(); setErro(""); setEnv(true);
    try {
      // RF05 registra a solicitação; RF07 redireciona ao WhatsApp
      const r = await api("/agendamentos", { method: "POST", body: { ...f, procedimentoId: Number(f.procedimentoId) } });
      window.location.href = r.whatsappUrl;
    } catch (err) { setErro(err.message); setEnv(false); }
  }
  const hoje = new Date().toISOString().slice(0, 10);
  return (
    <form className="form" onSubmit={enviar}>
      <h2>Solicitar agendamento</h2>
      <Campo label="Serviço desejado">
        <select required value={f.procedimentoId} onChange={set("procedimentoId")}>
          <option value="">Selecione</option>
          
          {procs.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
        </select>
      </Campo>
      <Campo label="Data desejada"><input type="date" min={hoje} required value={f.data} onChange={set("data")} /></Campo>
      <Campo label="Horário desejado"><input type="time" required value={f.horario} onChange={set("horario")} /></Campo>
      <Campo label="Telefone"><input type="tel" required placeholder="(34) 99999-9999" value={f.telefone} onChange={set("telefone")} /></Campo>
      <Campo label="Observações"><textarea rows={3} value={f.observacoes} onChange={set("observacoes")} /></Campo>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <button className="btn" disabled={env}>{env ? "Enviando…" : "Enviar e continuar no WhatsApp"}</button>
      <small>Sua solicitação fica pendente até a clínica confirmar pelo WhatsApp.</small>
    </form>
  );
}
export default function Agendar() { return <Protegido perfil="paciente"><Form /></Protegido>; }
