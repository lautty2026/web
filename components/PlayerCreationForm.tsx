"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGameStore } from "@/store/useGameStore";
import { NATIONALITIES } from "@/lib/game/engine";
import { Position } from "@/types/game";
import { initials } from "@/lib/utils";

const POSITIONS: Position[] = ["Arquero", "Defensor", "Mediocampista", "Enganche", "Delantero"];
const FEET = ["Derecho", "Izquierdo", "Ambidiestro"] as const;
const STYLES = ["Cabulero", "Habilidoso"] as const;

export function PlayerCreationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const startCareer = useGameStore((s) => s.startCareer);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nationality, setNationality] = useState(NATIONALITIES[0]);
  const [position, setPosition] = useState<Position>("Delantero");
  const [jerseyNumber, setJerseyNumber] = useState(9);
  const [foot, setFoot] = useState<(typeof FEET)[number]>("Derecho");
  const [playStyle, setPlayStyle] = useState<(typeof STYLES)[number]>("Habilidoso");
  const [dailyMode, setDailyMode] = useState(searchParams.get("diario") === "1");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError("Poné nombre y apellido para arrancar.");
      return;
    }
    if (jerseyNumber < 1 || jerseyNumber > 99) {
      setError("El número de camiseta va del 1 al 99.");
      return;
    }
    setError(null);
    startCareer({ firstName, lastName, nationality, position, jerseyNumber, foot, playStyle, dailyMode });
    router.push("/carrera");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardContent className="space-y-4 pt-5">
            <h2 className="font-display text-lg tracking-wide text-chalk-100">Datos del jugador</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-chalk-500">
                  Nombre
                </label>
                <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Ej: Diego" maxLength={20} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-chalk-500">
                  Apellido
                </label>
                <Input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Ej: Aguirre" maxLength={20} />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-chalk-500">
                Nacionalidad
              </label>
              <Select value={nationality} onChange={(e) => setNationality(e.target.value)}>
                {NATIONALITIES.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </Select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-chalk-500">
                  Posición
                </label>
                <Select value={position} onChange={(e) => setPosition(e.target.value as Position)}>
                  {POSITIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-chalk-500">
                  Número de camiseta
                </label>
                <Input
                  type="number"
                  min={1}
                  max={99}
                  value={jerseyNumber}
                  onChange={(e) => setJerseyNumber(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-chalk-500">
                  Pie hábil
                </label>
                <Select value={foot} onChange={(e) => setFoot(e.target.value as (typeof FEET)[number])}>
                  {FEET.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-chalk-500">
                  Estilo de juego
                </label>
                <Select value={playStyle} onChange={(e) => setPlayStyle(e.target.value as (typeof STYLES)[number])}>
                  {STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-pitch-600 bg-pitch-900 px-4 py-3">
              <input
                type="checkbox"
                checked={dailyMode}
                onChange={(e) => setDailyMode(e.target.checked)}
                className="h-4 w-4 accent-grass-500"
              />
              <span className="text-sm text-chalk-300">
                Jugar la <strong className="text-chalk-100">Carrera del Día</strong> (misma seed para todos hoy)
              </span>
            </label>

            {error && <p className="text-sm text-redcard-500">{error}</p>}
          </CardContent>
        </Card>

        <Button type="submit" size="lg" className="w-full">
          Debutar
        </Button>
      </form>

      {/* Preview tipo figurita */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="player-card aspect-[3/4] overflow-hidden p-6">
          <span className="jersey-number-watermark -right-4 -top-6">{jerseyNumber || "9"}</span>
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between">
              <Badge variant="grass">{position}</Badge>
              <span className="font-mono text-xs text-chalk-500">{nationality}</span>
            </div>
            <div>
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-grass-500 font-display text-xl text-grass-400">
                {initials(firstName || "?", lastName || "?")}
              </div>
              <p className="font-display text-2xl leading-tight tracking-wide text-chalk-100">
                {firstName || "Tu nombre"}
              </p>
              <p className="font-display text-2xl leading-tight tracking-wide text-chalk-100">
                {lastName || "acá"}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-chalk-400">
                <span>{foot}</span>
                <span>·</span>
                <span>{playStyle}</span>
                <span>·</span>
                <span>#{jerseyNumber || "-"}</span>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-chalk-500">Así arranca tu carnet. Va a cambiar con cada temporada.</p>
      </div>
    </div>
  );
}
