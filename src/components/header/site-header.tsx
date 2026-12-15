"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { ChevronLeft, ChevronRight, Menu, Search, ShoppingCart, UserRound, X } from "lucide-react"

import { announcements } from "@/data/home"
import { drawerNav, megaMenu, popularSearches, primaryNav } from "@/config/navigation"
import { siteConfig } from "@/config/site"
import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { WhatsAppIcon } from "@/components/footer/social-icons"
import { cn } from "@/lib/utils"
import { CART_ADD_EVENT } from "@/lib/fly-to-cart"
import { AvinaLogo } from "@/components/brand/avina-logo"


const ease = [0.22, 1, 0.36, 1] as const

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const { count, open: openEnquiry, account } = useEnquiry()

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 400 && y > prev && !megaOpen)
  })

  // Bring a scrolled-away header back so the cart is visible when a design flies into it
  useEffect(() => {
    const show = () => setHidden(false)
    window.addEventListener(CART_ADD_EVENT, show)
    return () => window.removeEventListener(CART_ADD_EVENT, show)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false)
        setSearchOpen(false)
        setMegaOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen, searchOpen])

  const solid = !overlay || scrolled || megaOpen
  const tone = solid ? "text-navy" : "text-ivory"

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease }}
        className={cn("fixed inset-x-0 top-0 z-50", tone)}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <AnnouncementBar />

        <div
          className={cn(
            "relative border-b transition-[background-color,border-color,backdrop-filter] duration-500",
            solid ? "border-navy/10 bg-ivory/95 backdrop-blur-md" : "border-ivory/20 bg-transparent"
          )}
        >
          <div className="mx-auto grid h-[72px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-10 lg:h-[84px]">
            {/* Left */}
            <div className="flex items-center gap-1 md:gap-3">
              <IconButton label="Open menu" onClick={() => setMenuOpen(true)}>
                <Menu className="size-[22px]" strokeWidth={1.2} />
              </IconButton>
              <IconButton label="Search jewellery" onClick={() => setSearchOpen(true)}>
                <Search className="size-5" strokeWidth={1.2} />
              </IconButton>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 hidden items-center gap-2 text-[10px] tracking-[0.24em] uppercase opacity-80 transition-opacity hover:opacity-100 xl:flex"
              >
                <WhatsAppIcon className="size-4" /> Trade desk
              </a>
            </div>

            {/* Logo */}
            <Link href="/" aria-label="AVINA DIRECT — home" className="flex flex-col items-center leading-none">
              <AvinaLogo decorative className="w-[128px] md:w-[168px]" />
              <span className="mt-1.5 font-radiant text-[8px] tracking-[0.5em] opacity-75 md:text-[9px]">DIRECT · 925 SILVER</span>
            </Link>

            {/* Right */}
            <div className="flex items-center justify-end gap-1 md:gap-3">
              <a
                href={account ? "/access/logout" : "/access"}
                className="hidden items-center gap-2 px-2 text-[10px] tracking-[0.24em] uppercase opacity-85 transition-opacity hover:opacity-100 md:flex"
              >
                <UserRound className="size-[18px]" strokeWidth={1.2} /> {account ? "Sign out" : "Buyer Login"}
              </a>
              <a href={account ? "/access/logout" : "/access"} aria-label={account ? "Sign out" : "Buyer login"} className="grid size-10 place-items-center md:hidden">
                <UserRound className="size-5" strokeWidth={1.2} />
              </a>
              <button
                type="button"
                onClick={openEnquiry}
                data-cart-target
                aria-label={`Cart, ${count} design${count === 1 ? "" : "s"}`}
                className="relative flex h-10 items-center gap-2 pr-1 pl-2 md:pr-2"
              >
                <ShoppingCart className="size-5" strokeWidth={1.2} />
                <span className="hidden text-[10px] tracking-[0.24em] uppercase lg:inline">Cart</span>
                <AnimatePresence>
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      className={cn(
                        "absolute top-1 left-5 grid size-[17px] place-items-center rounded-full text-[9px] font-normal",
                        solid ? "bg-navy text-ivory" : "bg-ivory text-navy"
                      )}
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Desktop nav row */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center justify-center gap-10 pb-4">
              {primaryNav.map((item) => (
                <li key={item.href} onMouseEnter={() => setMegaOpen(!!item.mega)}>
                  <Link
                    href={item.href}
                    aria-expanded={item.mega ? megaOpen : undefined}
                    onFocus={() => setMegaOpen(!!item.mega)}
                    className="footer-link font-vanity text-[12px] tracking-[0.2em] uppercase"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mega menu */}
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
                className="absolute inset-x-0 top-full hidden border-b border-navy/10 bg-ivory text-navy lg:block"
              >
                <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-10 px-10 py-12">
                  <MegaColumn title="Browse by Category" links={megaMenu.categories} className="col-span-3" />
                  <MegaColumn title="Collections" links={megaMenu.collections} className="col-span-3" />
                  <div className="col-span-6 grid grid-cols-2 gap-6">
                    {[
                      { label: "CZ Earrings", href: "/category/earrings", img: "/products/HSER011.jpg" },
                      { label: "CZ Rings", href: "/category/rings", img: "/products/HSR012.jpg" },
                    ].map((card) => (
                      <Link key={card.href} href={card.href} className="group block">
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#efede9]">
                          <Image
                            src={card.img}
                            alt={card.label}
                            fill
                            sizes="300px"
                            className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-3 text-[11px] tracking-[0.24em] uppercase">{card.label} →</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-10 place-items-center transition-opacity hover:opacity-70">
      {children}
    </button>
  )
}

function MegaColumn({ title, links, className }: { title: string; links: { label: string; href: string }[]; className?: string }) {
  return (
    <div className={className}>
      <p className="mb-6 text-[10px] tracking-[0.32em] whitespace-nowrap text-navy/50 uppercase">{title}</p>
      <ul className="space-y-3.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="footer-link font-vanity text-lg whitespace-nowrap">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function AnnouncementBar() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % announcements.length), 5000)
    return () => clearInterval(t)
  }, [])
  const go = (d: number) => setI((v) => (v + d + announcements.length) % announcements.length)

  return (
    <div className="bg-navy text-ivory">
      <div className="mx-auto flex h-9 max-w-[1600px] items-center justify-between px-3 md:px-10">
        <button type="button" aria-label="Previous announcement" onClick={() => go(-1)} className="opacity-60 hover:opacity-100">
          <ChevronLeft className="size-4" strokeWidth={1.3} />
        </button>
        <div className="relative h-full flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={i}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-0 truncate px-2 text-center text-[10.5px] leading-9 tracking-[0.06em] md:text-xs md:tracking-[0.08em]"
            >
              {announcements[i]}
            </motion.p>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next announcement" onClick={() => go(1)} className="opacity-60 hover:opacity-100">
          <ChevronRight className="size-4" strokeWidth={1.3} />
        </button>
      </div>
    </div>
  )
}

function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { account } = useEnquiry()
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Site menu">
          <motion.button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.6, ease }}
            className="absolute inset-y-0 left-0 flex w-full max-w-[520px] flex-col overflow-y-auto bg-ivory text-navy"
          >
            <div className="flex items-center justify-between border-b border-navy/10 px-6 py-5 md:px-10">
              <AvinaLogo decorative className="w-[104px]" />
              <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-10 place-items-center hover:opacity-60">
                <X className="size-6" strokeWidth={1.2} />
              </button>
            </div>
            <nav aria-label="All pages" className="flex-1 px-6 py-8 md:px-10">
              <ul className="space-y-10">
                {drawerNav.map((group, gi) => (
                  <motion.li
                    key={group.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + gi * 0.07, duration: 0.6, ease }}
                  >
                    <p className="mb-4 text-[10px] tracking-[0.32em] text-navy/45 uppercase">{group.title}</p>
                    <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {group.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} onClick={onClose} className="footer-link font-vanity text-xl leading-snug">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="grid grid-cols-2 border-t border-navy/10">
              <a href={account ? "/access/logout" : "/access"} className="flex h-16 items-center justify-center gap-2 text-[11px] tracking-[0.22em] uppercase hover:bg-sand/60">
                <UserRound className="size-4" strokeWidth={1.3} /> {account ? "Sign out" : "Buyer Login"}
              </a>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-16 items-center justify-center gap-2 bg-navy text-[11px] tracking-[0.22em] text-ivory uppercase"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] bg-ivory/97 text-navy backdrop-blur-sm"
        >
          <button type="button" onClick={onClose} aria-label="Close search" className="absolute top-6 right-6 grid size-11 place-items-center hover:opacity-60">
            <X className="size-6" strokeWidth={1.2} />
          </button>
          <motion.form
            action="/search"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6, ease }}
            className="mx-auto mt-[18vh] max-w-3xl px-6"
          >
            <label htmlFor="site-search" className="text-[10px] tracking-[0.32em] text-navy/50 uppercase">
              Search 5,000+ designs
            </label>
            <div className="mt-4 flex items-center gap-4 border-b border-navy/30 pb-4 focus-within:border-navy">
              <Search className="size-6 shrink-0" strokeWidth={1.2} />
              <input
                id="site-search"
                name="q"
                autoFocus
                placeholder="Design code, category or style…"
                className="w-full bg-transparent font-display text-3xl outline-none placeholder:text-navy/30 md:text-5xl"
              />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="mr-2 text-[10px] tracking-[0.28em] text-navy/50 uppercase">Popular</span>
              {popularSearches.map((s) => (
                <Link
                  key={s}
                  href={`/search?q=${encodeURIComponent(s)}`}
                  onClick={onClose}
                  className="rounded-full border border-navy/20 px-4 py-1.5 text-xs transition-colors hover:border-navy hover:bg-navy hover:text-ivory"
                >
                  {s}
                </Link>
              ))}
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
