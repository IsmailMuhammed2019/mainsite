import localFont from "next/font/local";

/** Archivo, used under the SIL Open Font License (see OFL.txt). */
export const archivo = localFont({
  src: "./Archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
});

export const archivoWide = localFont({
  src: "./ArchivoWide.woff2",
  weight: "100 900",
  variable: "--font-archivo-wide",
});
