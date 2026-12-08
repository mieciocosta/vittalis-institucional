import localFont from "next/font/local";

// Fonte dos títulos das campanhas e landings de vacina, pré-carregada SÓ nestas páginas.
// 08/12, pedido do master ("essa parte não casa com as demais no layout"): trocou a
// Cormorant pela Plus Jakarta Sans 800, a mesma da home, Pediatria, Fono, revista e /vacinas.
// Display "block" + preload segue evitando o pulo do título (CLS).
export const fonteTitulo = localFont({
  src: [{ path: "../../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" }],
  variable: "--fonte-tit",
  display: "block",
  preload: true,
  adjustFontFallback: "Arial",
});
