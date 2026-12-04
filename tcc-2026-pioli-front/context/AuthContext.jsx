"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api, perfilDe } from "@/lib/api";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("token")) return setCarregando(false);
    api("/usuarios/me").then(setUsuario).catch(() => localStorage.removeItem("token")).finally(() => setCarregando(false));
  }, []);

  const entrar = useCallback(async (email, senha) => {
    const r = await api("/auth/login", { method: "POST", body: { email, senha } });
    localStorage.setItem("token", r.token);
    const u = r.usuario || r.user || (await api("/usuarios/me"));
    setUsuario(u);
    return u;
  }, []);

  const cadastrar = useCallback(async (dados) => {
    await api("/auth/cadastro", { method: "POST", body: dados });
    return entrar(dados.email, dados.senha);
  }, [entrar]);

  const sair = useCallback(async () => {
    try { await api("/auth/logout", { method: "POST" }); } catch {}
    localStorage.removeItem("token");
    setUsuario(null);
  }, []);

  return <Ctx.Provider value={{ usuario, perfil: perfilDe(usuario), carregando, entrar, cadastrar, sair }}>{children}</Ctx.Provider>;
}
