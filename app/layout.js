import "./globals.css";

export const metadata = {
  title: "Restaurante Doretos",
  description: "Comida caseira, típicas da Itália. Bairro Panorama.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}