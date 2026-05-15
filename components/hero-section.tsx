"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Star, Users, Flame } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-background pt-16 md:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center gap-8 py-8 md:min-h-[calc(100vh-5rem)] md:flex-row md:gap-12 md:py-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            {/* Badges */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/50 px-3 py-1.5 text-sm font-medium text-accent-foreground">
                <Star className="h-4 w-4 fill-current text-amber-500" />
                4.9 Rating
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                <Users className="h-4 w-4" />
                1000+ pelanggan puas
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-[family-name:var(--font-archivo-black)] text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Ayam Geprek
              <br />
              <span className="text-primary">Pedas</span> yang
              <br />
              Bikin Nagih
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg text-muted-foreground md:text-xl">
              Sambal khas racikan sendiri, ayam crispy renyah sempurna.
              <br className="hidden md:block" />
              Dijamin ketagihan dari gigitan pertama!
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="#menu"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95"
              >
                Lihat Menu
              </Link>
              <Link
                href="#order"
                className="inline-flex items-center justify-center rounded-lg border-2 border-foreground/20 bg-transparent px-8 py-4 text-base font-semibold text-foreground transition-all hover:border-primary hover:text-primary active:scale-95"
              >
                Pesan Online
              </Link>
            </div>

            {/* Free Badge */}
            <div className="mt-6 flex items-center justify-center gap-2 md:justify-start">
              <Flame className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Gratis pilih level pedas sesuai selera!
              </span>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex-1"
          >
            <div className="relative aspect-square w-full max-w-lg md:max-w-xl lg:max-w-2xl">
              {/* Background decoration */}
              <div className="absolute inset-4 rounded-full bg-primary/10" />
              
              {/* Main Image */}
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/ayam-geprek-hero.jpg"
                  alt="Ayam Geprek rabbdev.ayam dengan sambal pedas dan nasi hangat"
                  width={600}
                  height={600}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-8 z-20 rounded-lg bg-card p-3 shadow-lg md:-right-8"
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-foreground">4.9</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-4 bottom-12 z-20 rounded-lg bg-primary p-3 shadow-lg md:-left-8"
              >
                <span className="text-sm font-semibold text-primary-foreground">
                  🔥 Best Seller!
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent blur-3xl" />
      </div>
    </section>
  )
}
