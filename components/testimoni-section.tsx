"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Rina Kusuma",
    role: "Mahasiswa UI",
    avatar: "https://i.pravatar.cc/150?img=1",
    rating: 5,
    text: "Pedesnya nampol tapi nagih banget! Jadi langganan tiap minggu 🔥",
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Karyawan Swasta",
    avatar: "https://i.pravatar.cc/150?img=3",
    rating: 5,
    text: "Geprek mozzarella nya gila sih, keju meleleh sempurna. Worth it banget!",
  },
  {
    id: 3,
    name: "Maya Putri",
    role: "Food Blogger",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text: "Sambalnya beda dari yang lain, ada rasa unik yang bikin ketagihan. Recommended!",
  },
  {
    id: 4,
    name: "Andi Wijaya",
    role: "Mahasiswa ITB",
    avatar: "https://i.pravatar.cc/150?img=8",
    rating: 5,
    text: "Paket mahasiswanya murah meriah, porsi gede, pedes mantap! 💪",
  },
]

export function TestimoniSection() {
  return (
    <section className="bg-secondary/30 py-16 md:py-24">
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
            Testimoni
          </span>
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl text-foreground md:text-4xl lg:text-5xl">
            Kata Mereka yang Sudah <span className="text-primary">Coba</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Ribuan pelanggan puas dengan kelezatan ayam geprek kami
          </p>
        </motion.div>

        {/* Testimonial Cards - Horizontal Scroll on Mobile */}
        <div className="flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="min-w-[280px] flex-shrink-0 rounded-xl bg-card p-6 shadow-sm md:min-w-0"
            >
              {/* Quote Icon */}
              <Quote className="mb-4 h-8 w-8 text-primary/20" />

              {/* Rating */}
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="mb-6 text-foreground/90">{testimonial.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={44}
                  height={44}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 gap-6 rounded-xl bg-foreground p-8 text-background md:grid-cols-4"
        >
          <div className="text-center">
            <p className="font-[family-name:var(--font-archivo-black)] text-3xl md:text-4xl">1000+</p>
            <p className="mt-1 text-sm text-background/70">Pelanggan Puas</p>
          </div>
          <div className="text-center">
            <p className="font-[family-name:var(--font-archivo-black)] text-3xl md:text-4xl">4.9</p>
            <p className="mt-1 text-sm text-background/70">Rating Google</p>
          </div>
          <div className="text-center">
            <p className="font-[family-name:var(--font-archivo-black)] text-3xl md:text-4xl">5+</p>
            <p className="mt-1 text-sm text-background/70">Level Pedas</p>
          </div>
          <div className="text-center">
            <p className="font-[family-name:var(--font-archivo-black)] text-3xl md:text-4xl">100%</p>
            <p className="mt-1 text-sm text-background/70">Ayam Segar</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
