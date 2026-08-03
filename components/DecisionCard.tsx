"use client";

import { motion } from "framer-motion";
import { DecisionEvent } from "@/types/game";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const CATEGORY_LABEL: Record<DecisionEvent["category"], string> = {
  entrenamiento: "Entrenamiento",
  vida: "Vida personal",
  conflicto: "Conflicto",
  oferta: "Oferta",
  lesion: "Parte médico",
  media: "Medios",
  narrativa: "Momento clave",
};

export function DecisionCard({
  event,
  onChoose,
}: {
  event: DecisionEvent;
  onChoose: (optionId: string) => void;
}) {
  return (
    <motion.div
      key={event.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <Card>
        <CardContent className="space-y-5 pt-5">
          <Badge variant="grass">{CATEGORY_LABEL[event.category]}</Badge>
          <div>
            <h2 className="font-display text-2xl tracking-wide text-chalk-100">{event.title}</h2>
            <p className="mt-2 text-chalk-300">{event.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-1">
            {event.options.map((option) => (
              <button
                key={option.id}
                onClick={() => onChoose(option.id)}
                className="group flex flex-col items-start rounded-xl border border-pitch-600 bg-pitch-900 px-4 py-3 text-left transition-all hover:border-grass-500 hover:bg-pitch-800 active:scale-[0.99]"
              >
                <span className="font-semibold text-chalk-100 group-hover:text-grass-400">
                  {option.label}
                </span>
                {option.description && (
                  <span className="mt-1 text-sm text-chalk-500">{option.description}</span>
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
