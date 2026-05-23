import "./globals.css";
import { Kanit } from "next/font/google";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-kanit",
  display: "swap",
});

export const metadata = {
  title: "Iván Henríquez - Senior Software Developer",
  description:
    "Portafolio de Iván Henríquez. Hoy puedes construir de todo con IA, ¿pero realmente sabes cómo funciona?",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={kanit.variable}>
      {/* suppressHydrationWarning: extensiones del navegador (ColorZilla,
          Grammarly, etc.) inyectan atributos al body antes de la hidratacion,
          lo que dispara warnings falsos. Esto los silencia solo aqui. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
