import { CLINICA } from "@/lib/api";
export default function Footer() {
  return (
    <footer className="rodape">
      <div className="container">
        <strong>{CLINICA.nome}</strong>
        <span>{CLINICA.endereco}</span>
        <a href={`https://wa.me/${CLINICA.whatsapp}`} target="_blank" rel="noreferrer">Falar no WhatsApp</a>
      </div>
    </footer>
  );
}
