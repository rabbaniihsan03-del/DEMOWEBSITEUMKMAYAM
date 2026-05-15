"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Flame } from "lucide-react"

const menuItems = [
  {
    id: 1,
    name: "Ayam Geprek Original",
    description: "Ayam crispy dengan sambal merah khas yang nampol",
    price: "Rp 15.000",
    image: "/images/geprek-original.jpg",
    spiceLevel: 3,
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Geprek Mozzarella",
    description: "Sensasi keju meleleh berpadu dengan pedas sambal",
    price: "Rp 22.000",
    image: "/images/geprek-mozza.jpg",
    spiceLevel: 2,
    badge: "Favorit",
  },
  {
    id: 3,
    name: "Geprek Sambal Ijo",
    description: "Sambal hijau segar dengan cita rasa berbeda",
    price: "Rp 17.000",
    image: "/images/geprek-ijo.jpg",
    spiceLevel: 2,
    badge: null,
  },
  {
    id: 4,
    name: "Paket Hemat Mahasiswa",
    description: "Geprek + nasi + es teh + kerupuk, pas di kantong!",
    price: "Rp 18.000",
    image: "/images/paket-hemat.jpg",
    spiceLevel: 3,
    badge: "Hemat",
  },
  {
    id: 5,
    name: "Nasi Box Geprek",
    description: "Cocok untuk acara, rapat, atau arisan",
    price: "Rp 20.000",
    image: "/images/nasi-box.jpg",
    spiceLevel: 2,
    badge: "Catering",
  },
]

function SpiceLevel({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3].map((i) => (
        <Flame
          key={i}
          className={`h-4 w-4 ${
            i <= level ? "fill-primary text-primary" : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  )
}

export function MenuSection() {
  return (
    <section id="menu" className="bg-secondary/50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="mb-2 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Menu Unggulan
          </span>
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl text-foreground md:text-4xl lg:text-5xl">
            Pilihan Ayam Geprek <span className="text-primary">Favorit</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Semua menu menggunakan ayam pilihan dan sambal racikan khas yang bikin nagih
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-md"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {item.badge && (
                  <span className="absolute left-3 top-3 rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-lg font-bold text-foreground">{item.name}</h3>
                  <SpiceLevel level={item.spiceLevel} />
                </div>
                <p className="mb-4 text-sm text-muted-foreground">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">{item.price}</span>
                  <button className="rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-background transition-all hover:bg-foreground/90 active:scale-95">
                    Order
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center justify-center rounded-lg border-2 border-foreground/20 px-8 py-3 text-base font-semibold text-foreground transition-all hover:border-primary hover:text-primary">
            Lihat Semua Menu
          </button>
        </div>
      </div>
    </section>
  )
}
