"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Campo from "@/components/Campo";

export default function Cadastro() {
  const { cadastrar } = useAuth();
  const router = useRouter();
  const [f, setF] = useState({ nome: "", email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [env, setEnv] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function enviar(e) {
    e.preventDefault(); setErro(""); setEnv(true);
    try { await cadastrar(f); router.push("/paciente"); }
    catch (err) { setErro(err.message); setEnv(false); }
  }
  return (
    <form className="form" onSubmit={enviar}>
      <h2>Criar conta</h2>
      <Campo label="Nome completo"><input required value={f.nome} onChange={set("nome")} /></Campo>
      <Campo label="E-mail"><input type="email" required value={f.email} onChange={set("email")} /></Campo>
      <Campo label="Senha"><input type="password" minLength={6} required value={f.senha} onChange={set("senha")} /></Campo>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <button className="btn" disabled={env}>{env ? "Criando…" : "Criar conta"}</button>
      <p>Já tem conta? <Link href="/login">Entrar</Link></p>
    </form>
  );
}
