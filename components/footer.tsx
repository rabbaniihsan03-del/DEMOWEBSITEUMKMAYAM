"use client"

import Link from "next/link"
import { Instagram, MapPin, Clock, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer id="order" className="bg-foreground text-background">
      {/* Order CTA Section */}
      <div className="border-b border-background/10 py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-archivo-black)] text-3xl md:text-4xl lg:text-5xl">
            Sudah Lapar? <span className="text-primary">Pesan Sekarang!</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-background/70">
            Tersedia di berbagai platform delivery atau langsung hubungi kami via WhatsApp
          </p>

          {/* Order Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-green-700 active:scale-95"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Order
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-green-600 active:scale-95"
            >
              GoFood
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-orange-600 active:scale-95"
            >
              ShopeeFood
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-red-700 active:scale-95"
            >
              GrabFood
            </a>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <Link href="#home" className="inline-block">
                <span className="font-[family-name:var(--font-archivo-black)] text-2xl text-primary">
                  rabbdev<span className="text-background">.ayam</span>
                </span>
              </Link>
              <p className="mt-4 text-background/70">
                Ayam geprek modern dengan sambal khas yang bikin nagih.
                Harga ramah, rasa premium!
              </p>
              {/* Social */}
              <div className="mt-6 flex gap-4">
                <a
                  href="https://instagram.com/rabbdev.ayam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-background/10 p-2 transition-colors hover:bg-background/20"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://tiktok.com/@rabbdev.ayam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-background/10 p-2 transition-colors hover:bg-background/20"
                  aria-label="TikTok"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="mb-4 font-bold text-background">Navigasi</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="#home" className="text-background/70 transition-colors hover:text-background">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="#menu" className="text-background/70 transition-colors hover:text-background">
                    Menu
                  </Link>
                </li>
                <li>
                  <Link href="#promo" className="text-background/70 transition-colors hover:text-background">
                    Promo
                  </Link>
                </li>
                <li>
                  <Link href="#tentang" className="text-background/70 transition-colors hover:text-background">
                    Tentang Kami
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-4 font-bold text-background">Kontak</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-background/70">
                    Jl. Contoh No. 123,<br />
                    Kota Contoh, Indonesia 12345
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-background/70">+62 812-3456-7890</span>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="mb-4 font-bold text-background">Jam Buka</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 flex-shrink-0 text-primary" />
                  <div className="text-background/70">
                    <p>Senin - Jumat</p>
                    <p className="font-semibold text-background">10:00 - 21:00</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 flex-shrink-0 text-primary" />
                  <div className="text-background/70">
                    <p>Sabtu - Minggu</p>
                    <p className="font-semibold text-background">10:00 - 22:00</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 border-t border-background/10 pt-8 text-center">
            <p className="text-sm text-background/50">
              © {new Date().getFullYear()} rabbdev.ayam. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
