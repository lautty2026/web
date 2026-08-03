"use client";

import { motion } from "framer-motion";
import { TransferOffer } from "@/types/game";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClubBadge } from "@/components/ClubBadge";

export function TransferOffers({
  offers,
  onChoose,
  onSkip,
}: {
  offers: TransferOffer[];
  onChoose: (offer: TransferOffer) => void;
  onSkip: () => void;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <Card>
        <CardContent className="space-y-5 pt-5">
          <div>
            <h2 className="font-display text-2xl tracking-wide text-chalk-100">Llegaron ofertas</h2>
            <p className="mt-1 text-chalk-400">Podés cambiar de aire o quedarte a pelearla donde estás.</p>
          </div>
          <div className="space-y-3">
            {offers.map((offer) => (
              <button
                key={offer.club.id}
                onClick={() => onChoose(offer)}
                className="flex w-full items-center justify-between rounded-xl border border-pitch-600 bg-pitch-900 px-4 py-3 text-left transition-all hover:border-grass-500 hover:bg-pitch-800"
              >
                <ClubBadge club={offer.club} />
                <span className="max-w-[40%] text-right text-xs text-chalk-500">{offer.reason}</span>
              </button>
            ))}
          </div>
          <Button variant="ghost" onClick={onSkip} className="w-full">
            Quedarme donde estoy
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
