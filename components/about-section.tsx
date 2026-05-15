"use client"

import { motion } from "framer-motion"
import { ChefHat, Flame, Heart, Award } from "lucide-react"

const features = [
  {
    icon: ChefHat,
    title: "Resep Rahasia",
    description: "Bumbu marinasi dan sambal racikan khas yang tidak akan kamu temukan di tempat lain",
  },
  {
    icon: Flame,
    title: "5+ Level Pedas",
    description: "Dari yang ringan sampai level iblis, sesuaikan dengan selera pedasmu",
  },
  {
    icon: Heart,
    title: "Harga Bersahabat",
    description: "Kualitas premium dengan harga yang ramah di kantong mahasiswa",
  },
  {
    icon: Award,
    title: "Ayam Pilihan",
    description: "Hanya menggunakan ayam segar berkualitas, digoreng crispy sempurna",
  },
]

export function AboutSection() {
  return (
    <section id="tentang" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="mb-2 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              Tentang Kami
            </span>
            <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl text-foreground md:text-4xl lg:text-5xl">
              Kenapa Harus <span className="text-primary">rabbdev.ayam</span>?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">rabbdev.ayam</span> lahir dari kecintaan pada kuliner
              pedas Indonesia. Kami percaya bahwa makanan enak tidak harus mahal.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Dengan sambal khas racikan sendiri dan ayam yang selalu fresh, kami berkomitmen memberikan
              pengalaman makan ayam geprek terbaik untuk kamu. Dari mahasiswa hingga pekerja kantoran,
              semua bisa menikmati kelezatan ayam geprek kami.
            </p>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="#order"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95"
              >
                Coba Sekarang
              </a>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-sm"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-bold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
