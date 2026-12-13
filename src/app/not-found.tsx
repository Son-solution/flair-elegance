import { MagneticButton } from "@/components/motion/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="label mb-6 text-grey-300">Fehler 404</p>
      <h1 className="font-display display-xl italic text-silver-shine">Seite nicht gefunden</h1>
      <p className="lead mt-8 max-w-md text-grey-300">Diese Seite existiert nicht (mehr). Vielleicht finden Sie, was Sie suchen, auf der Startseite.</p>
      <div className="mt-12">
        <MagneticButton href="/" variant="solid">Zur Startseite</MagneticButton>
      </div>
    </section>
  );
}
