"use client";



import { useState } from "react";

import Link from "next/link";

import { motion } from "framer-motion";

import { Send, CheckCircle, Plane } from "lucide-react";

import { Container } from "@/components/ui/container";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { DemoBadge } from "@/components/ui/demo-badge";

import { isFeatureEnabled } from "@/config/features";

import { trackNewsletter } from "@/lib/analytics";



export function Newsletter() {

  const [email, setEmail] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const [error, setError] = useState("");

  const isDemo = !isFeatureEnabled("LIVE_NEWSLETTER");



  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();

    setError("");



    try {

      const response = await fetch("/api/newsletter", {

        method: "POST",

        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({ email, source: "homepage" }),

      });



      const data = await response.json();



      if (!response.ok) {

        setError(data.error ?? "Iscrizione non riuscita. Riprova.");

        return;

      }



      trackNewsletter(email);

      setSubmitted(true);

    } catch {

      setError("Errore di connessione. Riprova tra poco.");

    }

  };



  return (

    <section id="newsletter" className="py-20 md:py-28">

      <Container>

        <motion.div

          initial={{ opacity: 0, y: 24 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true }}

          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}

          className="shadow-premium-lg relative overflow-hidden rounded-3xl bg-charcoal px-6 py-16 text-center md:px-16 md:py-20"

        >

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-polish-red/10" />



          <div className="relative z-10 mx-auto max-w-xl">

            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-gold/15">

              <Plane className="size-5 text-gold" />

            </div>

            {isDemo && (

              <div className="mb-3 flex justify-center">

                <DemoBadge className="border-amber-400/40 bg-amber-400/10 text-amber-200" />

              </div>

            )}

            <p className="mb-3 text-sm font-medium tracking-widest text-gold uppercase">
              Newsletter
            </p>

            <h2 className="font-heading text-3xl font-semibold text-white md:text-4xl">
              Aggiornamenti su rotte e destinazioni in Polonia
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/70">
              Consigli di viaggio, stime di volo e novità editoriali quando
              disponibili. Niente spam — puoi disiscriverti in qualsiasi
              momento.
            </p>



            {submitted ? (

              <motion.div

                initial={{ opacity: 0, scale: 0.95 }}

                animate={{ opacity: 1, scale: 1 }}

                className="mt-8 flex flex-col items-center gap-2 text-gold"

              >

                <CheckCircle className="size-5" />

                <span className="font-medium">
                  {isDemo
                    ? "Richiesta registrata in modalità demo. Ti avviseremo quando la newsletter sarà attiva."
                    : "Perfetto! Controlla la tua inbox per confermare l'iscrizione."}
                </span>

              </motion.div>

            ) : (

              <form

                onSubmit={handleSubmit}

                className="mt-8 flex flex-col gap-3 sm:flex-row"

              >

                <Input

                  type="email"

                  placeholder="La tua email"

                  value={email}

                  onChange={(e) => setEmail(e.target.value)}

                  required

                  className="h-12 flex-1 rounded-full border-white/10 bg-white/10 px-5 text-white placeholder:text-white/50 focus-visible:ring-gold/50"

                  aria-label="Indirizzo email per aggiornamenti editoriali"

                />

                <Button

                  type="submit"

                  className="h-12 rounded-full bg-gold px-8 text-charcoal hover:bg-gold/90"

                >

                  <Send className="size-4" />

                  Ricevi aggiornamenti

                </Button>

              </form>

            )}



            {error && (

              <p className="mt-3 text-sm text-polish-red/90" role="alert">

                {error}

              </p>

            )}



            <p className="mt-4 text-xs text-white/40">

              Iscrivendoti accetti la{" "}

              <Link

                href="/privacy"

                className="text-white/60 underline-offset-2 hover:underline"

              >

                Privacy Policy

              </Link>

              . Puoi disiscriverti in qualsiasi momento.

            </p>

          </div>

        </motion.div>

      </Container>

    </section>

  );

}

