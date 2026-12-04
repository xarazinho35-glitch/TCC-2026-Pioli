export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3333/api";
export const CLINICA = {
  nome: process.env.NEXT_PUBLIC_CLINICA_NOME || "Clínica Sorriso",
  whatsapp: process.env.NEXT_PUBLIC_CLINICA_WHATSAPP || "5534999999999",
  endereco: process.env.NEXT_PUBLIC_CLINICA_ENDERECO || "Uberlândia - MG",
};
export const getToken = () => (typeof window === "undefined" ? null : localStorage.getItem("token"));

export async function api(path, { method = "GET", body } = {}) {
  const token = getToken();
  const res = await fetch(API + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.erro || data?.error || data?.message || "Não foi possível concluir a ação.");
    err.status = res.status;
    throw err;
  }
  return data;
}

export const STATUS = ["pendente", "confirmado", "concluido", "cancelado"];
export const fmtData = (d) => (d ? new Date(d).toLocaleDateString("pt-BR", { timeZone: "UTC" }) : "-");
export const perfilDe = (u) => u?.perfil || u?.role || u?.tipo || null;
