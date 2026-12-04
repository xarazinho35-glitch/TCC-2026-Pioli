import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const titulo = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-titulo" });
const corpo = Public_Sans({ subsets: ["latin"], variable: "--f-corpo" });

export const metadata = {
  title: "Clínica Odontológica — agende sua consulta",
  description: "Conheça nossos serviços, crie sua conta e solicite seu agendamento pelo WhatsApp.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${corpo.variable}`}>
      <body>
        <AuthProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
