"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { CareerState, DecisionOption, Position, TransferOffer } from "@/types/game";
import {
  applyTransfer,
  canOfferVoluntaryRetirement,
  createCareer,
  declineTransfers,
  pickNextEvent,
  resolveDecision,
  retireVoluntarily,
} from "@/lib/game/engine";
import { SeededRandom, todaySeed } from "@/lib/game/rng";

interface NewPlayerInput {
  firstName: string;
  lastName: string;
  nationality: string;
  position: Position;
  jerseyNumber: number;
  foot: "Derecho" | "Izquierdo" | "Ambidiestro";
  playStyle: "Cabulero" | "Habilidoso";
  dailyMode: boolean;
}

interface GameStore {
  career: CareerState | null;
  runSeed: string | null;

  startCareer: (input: NewPlayerInput) => void;
  resolveCurrentDecision: (optionId: string) => void;
  chooseTransfer: (offer: TransferOffer) => void;
  skipTransfers: () => void;
  requestVoluntaryRetirement: (reason: string) => void;
  canRetireNow: () => boolean;
  resetCareer: () => void;
}

function makeRand(state: CareerState) {
  // combinamos la seed original con la temporada actual para que cada
  // decisión saque números distintos pero siga siendo reproducible en modo diario.
  return new SeededRandom(`${state.seed}-${state.player.season}-${state.log.length}`);
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      career: null,
      runSeed: null,

      startCareer: (input) => {
        const seed = input.dailyMode ? todaySeed() : nanoid(10);
        const career = createCareer({
          firstName: input.firstName,
          lastName: input.lastName,
          nationality: input.nationality,
          position: input.position,
          jerseyNumber: input.jerseyNumber,
          foot: input.foot,
          playStyle: input.playStyle,
          seed,
          isDailyRun: input.dailyMode,
        });
        const rand = makeRand(career);
        const nextEvent = pickNextEvent(career, rand);
        set({
          career: { ...career, pendingEvent: nextEvent },
          runSeed: seed,
        });
      },

      resolveCurrentDecision: (optionId: string) => {
        const current = get().career;
        if (!current || !current.pendingEvent) return;

        const option: DecisionOption | undefined = current.pendingEvent.options.find(
          (o) => o.id === optionId
        );
        if (!option) return;

        const rand = makeRand(current);
        const { state } = resolveDecision(
          { ...current, usedEventIds: [...current.usedEventIds, current.pendingEvent.id] },
          option,
          rand
        );

        if (state.finished) {
          set({ career: { ...state, pendingEvent: undefined } });
          return;
        }

        const nextRand = makeRand(state);
        const nextEvent = pickNextEvent(state, nextRand);
        set({ career: { ...state, pendingEvent: nextEvent } });
      },

      chooseTransfer: (offer: TransferOffer) => {
        const current = get().career;
        if (!current) return;
        const transferred = applyTransfer(current, offer);
        const nextRand = makeRand(transferred);
        const nextEvent = pickNextEvent(transferred, nextRand);
        set({ career: { ...transferred, pendingEvent: nextEvent } });
      },

      skipTransfers: () => {
        const current = get().career;
        if (!current) return;
        set({ career: declineTransfers(current) });
      },

      requestVoluntaryRetirement: (reason: string) => {
        const current = get().career;
        if (!current) return;
        set({ career: retireVoluntarily(current, reason) });
      },

      canRetireNow: () => {
        const current = get().career;
        if (!current) return false;
        return canOfferVoluntaryRetirement(current.player);
      },

      resetCareer: () => set({ career: null, runSeed: null }),
    }),
    {
      name: "el-camino-career",
    }
  )
);
