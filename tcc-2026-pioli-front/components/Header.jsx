"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { CLINICA } from "@/lib/api";

export default function Header() {
  const { usuario, perfil, sair } = useAuth();
  const router = useRouter();
  return (
    <header className="topo">
      <div className="container topo-in">
        <Link href="/" className="marca">{CLINICA.nome}</Link>
        <nav>
          <Link href="/#servicos">Serviços</Link>
          <Link href="/#contato">Contato</Link>
          {perfil !== "admin" && <Link href="/agendar" className="btn pequeno">Agendar consulta</Link>}
          {usuario ? (
            <>
              <Link href={perfil === "admin" ? "/admin" : "/paciente"}>{perfil === "admin" ? "Painel" : "Minha área"}</Link>
              <button className="link" onClick={async () => { await sair(); router.push("/"); }}>Sair</button>
            </>
          ) : (
            <>
              <Link href="/login">Entrar</Link>
              <Link href="/cadastro">Criar conta</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
