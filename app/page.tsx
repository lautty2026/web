import Link from "next/link";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Users, Shirt, Flag } from "lucide-react";

const CAREER_STAGES = [
  {
    label: "Debut",
    title: "Las inferiores del ascenso",
    text: "Firmás tu primer contrato en un club del ascenso argentino. Ahí arranca todo: entrenamientos, primeros minutos, primeras presiones.",
  },
  {
    label: "Ascenso",
    title: "Primera y los primeros títulos",
    text: "Si rendís, llegan las ofertas de Primera. Cada decisión (un DT que te banca, una lesión, un cruce con la hinchada) define tu camino.",
  },
  {
    label: "Consagración",
    title: "El salto a Europa",
    text: "Con overall y reputación altos, empiezan a mirarte de afuera. Ligas medias primero, los grandes clubes después, si te lo ganás.",
  },
  {
    label: "Retiro",
    title: "El resumen de una carrera",
    text: "Vos elegís cuándo colgar los botines (desde los 30) o jugás hasta que el cuerpo no dé más. Al final, tu carrera queda lista para compartir.",
  },
];

const MOCK_RANKING = [
  { name: "L. Guarnizo", club: "Real Madrid", goals: 312, titles: 9 },
  { name: "F. Cardozo", club: "Manchester City", goals: 288, titles: 11 },
  { name: "T. Almada Jr.", club: "River Plate", goals: 261, titles: 7 },
  { name: "N. Bracamonte", club: "Inter de Milán", goals: 244, titles: 6 },
  { name: "E. Duarte", club: "Benfica", goals: 229, titles: 8 },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="grass" className="mb-6">
              Gratis · Sin descargas · Una carrera nueva cuando quieras
            </Badge>
            <h1 className="font-display text-5xl leading-[0.95] tracking-wide text-chalk-100 sm:text-7xl">
              DE LA RESERVA
              <br />
              <span className="text-grass-400">A LA GLORIA.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-chalk-300">
              Creá tu futbolista, debutá en el ascenso argentino y tomá cada decisión de su
              carrera: entrenamientos, ofertas, lesiones, conflictos con el DT. Vos escribís
              la historia, hasta el último partido.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/crear-jugador">
                <Button size="lg" className="w-full sm:w-auto">
                  <Shirt className="h-5 w-5" />
                  Empezar mi carrera
                </Button>
              </Link>
              <Link href="/crear-jugador?diario=1">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <Flag className="h-5 w-5" />
                  Carrera del día
                </Button>
              </Link>
            </div>
            <p className="mt-4 text-xs text-chalk-500">
              La Carrera del Día le da los mismos eventos a todos los que jueguen hoy. Mañana cambia la seed.
            </p>
          </div>
        </section>

        {/* CÓMO FUNCIONA */}
        <section className="border-t border-pitch-800 px-5 py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-3xl tracking-wide text-chalk-100 sm:text-4xl">
              Así se juega una carrera
            </h2>
            <p className="mt-2 max-w-2xl text-chalk-400">
              Cuatro etapas, como cualquier carrera real. Vos decidís cómo se atraviesa cada una.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CAREER_STAGES.map((stage) => (
                <Card key={stage.label} className="animate-fade-up">
                  <CardContent className="pt-5">
                    <span className="font-mono text-xs tracking-widest text-grass-400">
                      {stage.label.toUpperCase()}
                    </span>
                    <h3 className="mt-2 font-display text-lg tracking-wide text-chalk-100">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm text-chalk-400">{stage.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* RANKING */}
        <section className="border-t border-pitch-800 px-5 py-16">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-gold-500" />
              <h2 className="font-display text-3xl tracking-wide text-chalk-100">
                Ranking de leyendas
              </h2>
            </div>
            <p className="mt-2 text-chalk-400">
              Las mejores carreras jugadas por la comunidad. (Ejemplo — el tuyo puede ser el próximo.)
            </p>
            <Card className="mt-6">
              <CardContent className="pt-5">
                <div className="divide-y divide-pitch-700">
                  {MOCK_RANKING.map((row, i) => (
                    <div key={row.name} className="flex items-center justify-between gap-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="w-6 font-mono text-sm text-chalk-500">{i + 1}</span>
                        <div>
                          <p className="font-semibold text-chalk-100">{row.name}</p>
                          <p className="text-xs text-chalk-500">{row.club}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-right">
                        <div>
                          <p className="font-mono text-sm text-grass-400">{row.goals}</p>
                          <p className="text-[10px] uppercase text-chalk-500">goles</p>
                        </div>
                        <div>
                          <p className="font-mono text-sm text-gold-400">{row.titles}</p>
                          <p className="text-[10px] uppercase text-chalk-500">títulos</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-chalk-500">
              <Users className="h-4 w-4" />
              <Link href="/ranking" className="underline decoration-dotted underline-offset-4 hover:text-grass-400">
                Ver el ranking completo
              </Link>
            </div>
          </div>
        </section>

        <footer className="border-t border-pitch-800 px-5 py-10 text-center text-xs text-chalk-500">
          El Camino no está afiliado a ninguna liga, club o federación real. Los nombres de clubes se
          usan a modo de ambientación futbolera.
        </footer>
      </main>
    </>
  );
}
