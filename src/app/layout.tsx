import "@fontsource-variable/bodoni-moda/wght.css";
import "@fontsource/caveat/latin-600.css";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata = {
  title: "Muzammil — Software Engineer & AI Enthusiast",
  description: "A walk through Muzammil’s illustrated portfolio.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
