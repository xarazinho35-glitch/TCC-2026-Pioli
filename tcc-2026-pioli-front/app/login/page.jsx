"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Campo from "@/components/Campo";

function Form() {
  const { entrar } = useAuth();
  const router = useRouter();
  const next = useSearchParams().get("next");
  const [f, setF] = useState({ email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [env, setEnv] = useState(false);

  async function enviar(e) {
    e.preventDefault(); setErro(""); setEnv(true);
    try {
      const u = await entrar(f.email, f.senha);
      const perfil = u.perfil || u.role || u.tipo;
      router.push(next || (perfil === "admin" ? "/admin" : "/paciente"));
    } catch (err) { setErro(err.message); setEnv(false); }
  }
  return (
    <form className="form" onSubmit={enviar}>
      <h2>Entrar</h2>
      <Campo label="E-mail"><input type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Campo>
      <Campo label="Senha"><input type="password" required value={f.senha} onChange={(e) => setF({ ...f, senha: e.target.value })} /></Campo>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <button className="btn" disabled={env}>{env ? "Entrando…" : "Entrar"}</button>
      <p>Ainda não tem conta? <Link href="/cadastro">Criar conta</Link></p>
    </form>
  );
}
export default function Login() { return <Suspense><Form /></Suspense>; }
