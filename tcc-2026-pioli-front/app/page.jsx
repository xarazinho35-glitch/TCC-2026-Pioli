import Link from "next/link";
import { API, CLINICA } from "@/lib/api";

async function getProcedimentos() {
  try {
    const r = await fetch(`${API}/procedimentos`, { next: { revalidate: 60 } });
    return r.ok ? await r.json() : [];
  } catch { return []; }
}

export default async function Home() {
  const procs = await getProcedimentos();
  return (
    <div className="container">
      <section className="hero">
        <h1>Cuidado odontológico sem complicação.</h1>
        <p>Conheça nossos serviços, solicite seu horário em poucos minutos e confirme direto com a clínica pelo WhatsApp.</p>
        <div className="acoes">
          <Link href="/agendar" className="btn">Agendar consulta</Link>
          <a className="btn claro" href={`https://wa.me/${CLINICA.whatsapp}`} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
        </div>
      </section>

      <section id="servicos" className="secao">
        <h2>Serviços</h2>
        {procs.length === 0 ? <p className="aviso">Os serviços serão exibidos aqui em breve.</p> : (
          <div className="grade">
            {procs.map((p) => (
              <article className="cartao" key={p.id}>
                <h3>{p.nome}</h3>
                <p>{p.descricao}</p>
                {p.preco != null && <small>A partir de R$ {Number(p.preco).toFixed(2)}</small>}
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="contato" className="secao">
        <h2>Contato e localização</h2>
        <p>{CLINICA.endereco}</p>
        <p>Atendimento com horário marcado. A clínica confirma sua solicitação pelo WhatsApp.</p>
      </section>
    </div>
  );
}
