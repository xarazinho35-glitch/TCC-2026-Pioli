"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Protege páginas (RN01/RN02/RF12). perfil: "paciente" | "admin"
export default function Protegido({ perfil, children }) {
  const { usuario, perfil: meu, carregando } = useAuth();
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    if (carregando) return;
    if (!usuario) router.replace(`/login?next=${path}`);
    else if (perfil && meu !== perfil) router.replace(meu === "admin" ? "/admin" : "/paciente");
  }, [carregando, usuario, meu, perfil, router, path]);
  if (carregando || !usuario || (perfil && meu !== perfil)) return <p className="aviso container">Carregando…</p>;
  return children;
}
