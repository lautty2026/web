import { Suspense } from "react";
import { Header } from "@/components/Header";
import { PlayerCreationForm } from "@/components/PlayerCreationForm";

export const metadata = {
  title: "Creá tu jugador",
};

export default function CrearJugadorPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-12">
        <h1 className="font-display text-3xl tracking-wide text-chalk-100 sm:text-4xl">
          Armá tu jugador
        </h1>
        <p className="mt-2 text-chalk-400">
          Esta ficha define cómo arranca tu historia. El resto lo escribís vos, decisión por decisión.
        </p>
        <div className="mt-8">
          <Suspense fallback={null}>
            <PlayerCreationForm />
          </Suspense>
        </div>
      </main>
    </>
  );
}
