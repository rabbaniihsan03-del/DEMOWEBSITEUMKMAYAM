"use client"

import { motion } from "framer-motion"
import { Gift, Percent, Truck } from "lucide-react"

const promos = [
  {
    id: 1,
    title: "Combo Hemat",
    description: "Beli 2 paket geprek, gratis es teh manis!",
    validUntil: "s/d 30 Juni 2026",
    icon: Gift,
    bgColor: "bg-primary",
    textColor: "text-primary-foreground",
  },
  {
    id: 2,
    title: "Diskon 20%",
    description: "Order via GoFood & ShopeeFood dapat diskon langsung",
    validUntil: "Setiap hari",
    icon: Percent,
    bgColor: "bg-foreground",
    textColor: "text-background",
  },
  {
    id: 3,
    title: "Gratis Ongkir",
    description: "Free delivery untuk pesanan min. Rp 50.000",
    validUntil: "Radius 3km",
    icon: Truck,
    bgColor: "bg-accent",
    textColor: "text-accent-foreground",
  },
]

export function PromoSection() {
  return (
    <section id="promo" className="bg-background py-16 md:py-24">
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
            🔥 Promo Spesial
          </span>
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl text-foreground md:text-4xl lg:text-5xl">
            Promo <span className="text-primary">Gila-Gilaan</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Jangan sampai kelewatan promo menarik dari rabbdev.ayam!
          </p>
        </motion.div>

        {/* Promo Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {promos.map((promo, index) => {
            const Icon = promo.icon
            return (
              <motion.div
                key={promo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-xl ${promo.bgColor} p-6 transition-transform hover:scale-[1.02] md:p-8`}
              >
                {/* Icon */}
                <div className={`mb-4 inline-flex rounded-lg bg-background/20 p-3 ${promo.textColor}`}>
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <h3 className={`mb-2 text-xl font-bold ${promo.textColor} md:text-2xl`}>
                  {promo.title}
                </h3>
                <p className={`mb-4 ${promo.textColor} opacity-90`}>
                  {promo.description}
                </p>
                <span className={`inline-block rounded-full bg-background/20 px-3 py-1 text-sm font-medium ${promo.textColor}`}>
                  {promo.validUntil}
                </span>

                {/* Decorative circle */}
                <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-background/10" />
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 p-6 text-center md:p-8"
        >
          <p className="mb-4 text-lg font-medium text-foreground">
            Mau dapat info promo terbaru langsung di WhatsApp?
          </p>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-green-700 active:scale-95">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Join WhatsApp Channel
          </button>
        </motion.div>
      </div>
    </section>
  )
}
