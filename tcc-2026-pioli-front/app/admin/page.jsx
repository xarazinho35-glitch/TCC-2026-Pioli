"use client";
import { useEffect, useState } from "react";
import { api, fmtData, STATUS } from "@/lib/api";
import Protegido from "@/components/Protegido";
import { StatusBadge } from "@/components/Campo";

function Agendamentos() {
  const [filtro, setFiltro] = useState("");
  const [lista, setLista] = useState(null);
  const [erro, setErro] = useState("");
  const carregar = () => api(`/agendamentos${filtro ? `?status=${filtro}` : ""}`).then(setLista).catch((e) => setErro(e.message));
  useEffect(() => { carregar(); }, [filtro]);
  async function mudar(id, status) {
    try { await api(`/agendamentos/${id}/status`, { method: "PATCH", body: { status } }); carregar(); } catch (e) { setErro(e.message); }
  }
  return (
    <>
      <div className="abas">
        {["", ...STATUS].map((s) => <button key={s} className={`aba ${filtro === s ? "ativa" : ""}`} onClick={() => setFiltro(s)}>{s || "todos"}</button>)}
      </div>
      {erro && <p className="erro" role="alert">{erro}</p>}
      {!lista ? <p className="aviso">Carregando…</p> : lista.length === 0 ? <p className="aviso">Nenhuma solicitação encontrada.</p> : (
        <div className="rolagem"><table className="tabela">
          <thead><tr><th>Paciente</th><th>Serviço</th><th>Data</th><th>Telefone</th><th>Status</th></tr></thead>
          <tbody>{lista.map((a) => (
            <tr key={a.id}>
              <td>{a.paciente?.nome || a.paciente?.usuario?.nome || `#${a.pacienteId}`}</td>
              <td>{a.procedimento?.nome}</td>
              <td>{fmtData(a.data)} {a.horario}</td>
              <td>{a.telefone}</td>
              <td><select value={a.status} onChange={(e) => mudar(a.id, e.target.value)} aria-label="Alterar status">{STATUS.map((s) => <option key={s}>{s}</option>)}</select></td>
            </tr>))}</tbody>
        </table></div>
      )}
    </>
  );
}

function Pacientes() {
  const [lista, setLista] = useState(null);
  useEffect(() => { api("/pacientes").then(setLista).catch(() => setLista([])); }, []);
  if (!lista) return <p className="aviso">Carregando…</p>;
  return (
    <div className="rolagem"><table className="tabela">
      <thead><tr><th>Nome</th><th>E-mail</th><th>Telefone</th></tr></thead>
      <tbody>{lista.map((p) => <tr key={p.id}><td>{p.nome || p.usuario?.nome}</td><td>{p.email || p.usuario?.email}</td><td>{p.telefone}</td></tr>)}</tbody>
    </table></div>
  );
}

function Procedimentos() {
  const [lista, setLista] = useState([]);
  const [f, setF] = useState({ nome: "", descricao: "", preco: "" });
  const [erro, setErro] = useState("");
  const carregar = () => api("/procedimentos").then(setLista);
  useEffect(() => { carregar(); }, []);
  async function criar(e) {
    e.preventDefault(); setErro("");
    try { await api("/procedimentos", { method: "POST", body: { ...f, preco: f.preco ? Number(f.preco) : undefined } }); setF({ nome: "", descricao: "", preco: "" }); carregar(); }
    catch (err) { setErro(err.message); }
  }
  async function remover(id) {
    if (!confirm("Remover este serviço?")) return;
    try { await api(`/procedimentos/${id}`, { method: "DELETE" }); carregar(); } catch (err) { setErro(err.message); }
  }
  return (
    <>
      <form onSubmit={criar} className="grade" style={{ marginBottom: "1.2rem", alignItems: "end" }}>
        <input required placeholder="Nome" value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} />
        <input placeholder="Descrição" value={f.descricao} onChange={(e) => setF({ ...f, descricao: e.target.value })} />
        <input type="number" step="0.01" placeholder="Preço" value={f.preco} onChange={(e) => setF({ ...f, preco: e.target.value })} />
        <button className="btn">Adicionar serviço</button>
      </form>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <div className="rolagem"><table className="tabela">
        <thead><tr><th>Serviço</th><th>Descrição</th><th></th></tr></thead>
        <tbody>{lista.map((p) => <tr key={p.id}><td>{p.nome}</td><td>{p.descricao}</td><td><button className="link" onClick={() => remover(p.id)}>Remover</button></td></tr>)}</tbody>
      </table></div>
    </>
  );
}

const ABAS = { Agendamentos, Pacientes, Serviços: Procedimentos };
function Painel() {
  const [aba, setAba] = useState("Agendamentos");
  const Atual = ABAS[aba];
  return (
    <div className="container pagina">
      <h2>Painel administrativo</h2>
      <div className="abas">{Object.keys(ABAS).map((a) => <button key={a} className={`aba ${aba === a ? "ativa" : ""}`} onClick={() => setAba(a)}>{a}</button>)}</div>
      <Atual />
    </div>
  );
}
export default function Admin() { return <Protegido perfil="admin"><Painel /></Protegido>; }
