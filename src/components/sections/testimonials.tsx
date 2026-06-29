"use client";



import { useState, useEffect, useCallback } from "react";

import { motion, AnimatePresence } from "framer-motion";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { Container } from "@/components/ui/container";

import { SectionHeader } from "@/components/ui/section-header";

import { testimonials } from "@/lib/data/testimonials";



export function Testimonials() {

  const [current, setCurrent] = useState(0);

  const [direction, setDirection] = useState(0);



  const next = useCallback(() => {

    setDirection(1);

    setCurrent((prev) => (prev + 1) % testimonials.length);

  }, []);



  const prev = () => {

    setDirection(-1);

    setCurrent(

      (prev) => (prev - 1 + testimonials.length) % testimonials.length

    );

  };



  useEffect(() => {

    const timer = setInterval(next, 6000);

    return () => clearInterval(timer);

  }, [next]);



  const testimonial = testimonials[current];



  const variants = {

    enter: (dir: number) => ({

      x: dir > 0 ? 60 : -60,

      opacity: 0,

    }),

    center: {

      x: 0,

      opacity: 1,

    },

    exit: (dir: number) => ({

      x: dir > 0 ? -60 : 60,

      opacity: 0,

    }),

  };



  return (

    <section className="py-20 md:py-28">

      <Container>

        <SectionHeader

          eyebrow="Esempi di viaggio"

          title="Come potrebbe essere il tuo viaggio"

          description="Scenari illustrativi basati su esperienze tipiche in Polonia — non recensioni verificate."

        />



        <p className="mx-auto -mt-6 mb-10 max-w-2xl text-center text-xs text-muted-foreground">

          I profili e i dettagli sono esempi editoriali per ispirarti. Non

          rappresentano testimonianze certificate di utenti reali.

        </p>



        <div className="relative mx-auto max-w-3xl">

          <Quote className="absolute -top-4 left-0 size-10 text-gold/20" />



          <div className="overflow-hidden rounded-3xl bg-white p-8 shadow-premium md:p-12">

            <AnimatePresence mode="wait" custom={direction}>

              <motion.div

                key={current}

                custom={direction}

                variants={variants}

                initial="enter"

                animate="center"

                exit="exit"

                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}

                className="text-center"

              >

                <div

                  className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-charcoal/5 ring-2 ring-gold/20"

                  aria-hidden

                >

                  <span className="font-heading text-lg font-semibold text-charcoal">

                    {testimonial.initials}

                  </span>

                </div>



                <blockquote className="font-heading text-lg leading-relaxed text-charcoal md:text-xl">

                  &ldquo;{testimonial.text}&rdquo;

                </blockquote>



                <div className="mt-6">

                  <p className="font-medium text-charcoal">

                    {testimonial.profile}

                  </p>

                  <p className="text-sm text-muted-foreground">

                    {testimonial.detail} · {testimonial.destination}

                  </p>

                </div>

              </motion.div>

            </AnimatePresence>



            <div className="mt-8 flex items-center justify-center gap-4">

              <button

                type="button"

                onClick={prev}

                className="rounded-full border border-border p-2 transition-colors hover:bg-muted"

                aria-label="Esempio precedente"

              >

                <ChevronLeft className="size-4" />

              </button>



              <div className="flex gap-1.5">

                {testimonials.map((_, i) => (

                  <button

                    key={i}

                    type="button"

                    onClick={() => {

                      setDirection(i > current ? 1 : -1);

                      setCurrent(i);

                    }}

                    className={`size-2 rounded-full transition-all ${

                      i === current

                        ? "w-6 bg-gold"

                        : "bg-border hover:bg-gold/40"

                    }`}

                    aria-label={`Vai all'esempio ${i + 1}`}

                  />

                ))}

              </div>



              <button

                type="button"

                onClick={next}

                className="rounded-full border border-border p-2 transition-colors hover:bg-muted"

                aria-label="Esempio successivo"

              >

                <ChevronRight className="size-4" />

              </button>

            </div>

          </div>

        </div>

      </Container>

    </section>

  );

}

