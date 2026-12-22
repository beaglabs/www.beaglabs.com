'use client'

import Link from 'next/link'
import Image from 'next/image'
import { BriefRequestNav } from '@/components/brief-request-nav'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import * as MenuPrimitive from '@radix-ui/react-navigation-menu'
import { ArrowRight, BookOpen, Bot, ChevronDown, FileText, Layers, LifeBuoy, Mail, Menu, Newspaper, Scale, ScrollText, X } from 'lucide-react'
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem,
  NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

const GROUPS = [
  { name: 'Explore', feature: { title: 'How to buy', href: '#how-to-buy' }, links: [
    { icon: Bot, title: 'Agentic ERP', href: '/agentic-erp', description: 'Model-aware orchestration across your existing systems of record.' },
    { icon: ScrollText, title: 'Papyrus', href: '/products/papyrus', description: 'Explore Papyrus and its Classes, agents, and workflows.' },
    { icon: Layers, title: 'Capabilities', href: '/capabilities', description: 'Explore technical capabilities.' },
  ] },
  { name: 'Resources', feature: { title: 'Get the solution brief', href: '#solution-brief' }, links: [
    { icon: Newspaper, title: 'Blog', href: '/blog', description: 'Ideas, announcements, and engineering notes.' },
    { icon: BookOpen, title: 'Papyrus Docs', href: '/docs/papyrus', description: 'YAML configuration and the authenticated OpenAPI reference.' },
    { icon: Scale, title: 'Comparisons', href: '/compare', description: 'Compare approaches and technologies.' },
  ] },
  { name: 'Company', feature: { title: 'Beag Labs concierge', href: '#concierge' }, links: [
    { icon: LifeBuoy, title: 'Support', href: '/support', description: 'Commercial and government support.' },
    { icon: Mail, title: 'Contact', href: '/contact', description: 'Speak with our team.' },
  ] },
] as const

const triggerClass = 'rounded-full border-2 border-transparent bg-transparent px-3 py-2 text-[11px] font-extrabold uppercase tracking-[.08em] text-[#1a1714] shadow-none hover:border-[#1a1714] hover:bg-[#fffaf3] focus:bg-[#fffaf3] data-[state=open]:border-[#1a1714] data-[state=open]:bg-[#fffaf3] data-[state=open]:text-[#1a1714]'
const itemClass = 'block rounded-xl border-2 border-transparent p-3 text-[#1a1714] outline-none hover:border-[#1a1714] hover:bg-[#f7c995] focus:border-[#1a1714] focus:bg-[#f7c995]'

export function Navbar({ bannerHeight = 0 }: { bannerHeight?: number }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  if (pathname === '/') return <HomeNavbar />
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 z-50 border-b-[3px] border-[#1a1714] bg-[#fdeee1] text-[#1a1714]" style={{ top: bannerHeight }}>
      <div className="flex h-16 w-full items-center gap-3 px-3 lg:px-4">
        <Link href="/" aria-label="Beag Labs home" className="flex shrink-0 items-center gap-2.5 text-[#1a1714]">
          <Image src="/brand/beag-mark.png" alt="" width={44} height={44} priority className="h-11 w-11 transition-transform duration-300 hover:-rotate-6" />
          <span className="hidden font-display text-[18px] font-black uppercase tracking-[0.02em] sm:inline">Beag Labs</span>
        </Link>
        <div className="ml-3 hidden items-center gap-3 md:flex">
          <NavigationMenu viewport={false}>
            <NavigationMenuList>
              {GROUPS.map(group => (
                <NavigationMenuItem key={group.name}>
                  <NavigationMenuTrigger className={triggerClass}>{group.name}</NavigationMenuTrigger>
                  <NavigationMenuContent className="!left-0 !right-auto !top-full !mt-2 !w-[min(88vw,440px)] !rounded-2xl !border-[3px] !border-[#1a1714] !bg-[#fffaf3] !p-2 !text-[#1a1714] !shadow-[6px_6px_0_#1a1714]">
                    <ul className="grid gap-1 sm:grid-cols-2">
                      {group.links.map(link => (
                        <li key={link.href}>
                          <NavigationMenuLink asChild>
                            <Link href={link.href} className={itemClass}>
                              <span className="block text-xs font-extrabold uppercase tracking-wide">{link.title}</span>
                              <span className="mt-1 block text-xs font-medium leading-5 text-[#5b4a3d]">{link.description}</span>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <BriefRequestNav />
          <button type="button" className="inline-flex h-10 w-10 items-center justify-center border-2 border-[#1a1714] bg-[#fffaf3] md:hidden" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="mobile-site-navigation" onClick={() => setMobileOpen(v => !v)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div id="mobile-site-navigation" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t-[3px] border-[#1a1714] bg-[#fffaf3] px-6 py-4 md:hidden">
          {GROUPS.map(group => (
            <details key={group.name} className="border-b-2 border-[#1a1714] py-2" open={group.name === 'Explore'}>
              <summary className="cursor-pointer py-2 text-xs font-black uppercase tracking-wider">{group.name}</summary>
              <div className="grid gap-1 pb-2">
                {group.links.map(link => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block p-2 hover:bg-[#f7c995] focus:bg-[#f7c995]">
                  <span className="block text-sm font-bold">{link.title}</span><span className="text-xs text-[#5b4a3d]">{link.description}</span>
                </Link>)}
              </div>
            </details>
          ))}
        </div>
      )}
    </nav>
  )
}

const navWidth = 'mx-auto w-[min(1240px,100%-32px)]'
const contactClass = 'rounded-md border-2 border-[#1a1714] bg-[#1a1714] px-5 py-2.5 font-semibold text-white transition hover:bg-[#e5632f] hover:text-[#1a1714]'

function HomeNavbar() {
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-paper text-[#1a1714] transition-shadow ${scrolled ? 'shadow-[0_6px_24px_#1111110d]' : ''}`}
      onKeyDown={event => { if (event.key === 'Escape') setMobile(false) }}
      onClick={event => {
        if ((event.target as Element).closest('a')) {
          setMobile(false)
          setMenu('')
        }
      }}>
      <div className="flex items-center justify-center gap-3 bg-[#1a1714] px-3 py-2 text-center text-xs text-white sm:text-sm">
        <span><b className="text-[#ff8a55]">Papyrus</b> is Awardable on <span className="hidden sm:inline">the CDAO </span>Tradewinds<span className="hidden sm:inline"> Solutions Marketplace</span>.</span>
        <a href="#how-to-buy" className="inline-flex shrink-0 items-center gap-1 font-semibold underline underline-offset-4">How to buy <ArrowRight size={14} /></a>
      </div>
      <div className={`${navWidth} flex h-[76px] items-center justify-between gap-4`}>
        <Link href="/" aria-label="Beag Labs home" className="flex items-center gap-2 text-[1.45rem] font-bold tracking-tight">
          <Image src="/brand/beag-mark.png" alt="" width={42} height={42} priority className="transition-transform hover:-rotate-6" />
          Beag Labs
        </Link>
        <MenuPrimitive.Root aria-label="Primary" className="hidden lg:block [&>div]:static!" value={menu} onValueChange={setMenu} delayDuration={80}>
          <MenuPrimitive.List className="flex">
            {GROUPS.map(group => (
              <MenuPrimitive.Item key={group.name}>
                <MenuPrimitive.Trigger className="group flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 font-medium transition hover:bg-[#fde3c8] data-[state=open]:bg-[#fde3c8]">
                  {group.name} <ChevronDown size={16} className="transition-transform group-data-[state=open]:rotate-180" />
                </MenuPrimitive.Trigger>
                <MenuPrimitive.Content className="absolute inset-x-0 top-full hidden border-t border-black/10 bg-paper py-10 lg:block">
                  <div className={`${navWidth} flex gap-16`}>
                    <Link href={group.feature.href} className="grid w-64 shrink-0 content-start gap-3 font-semibold">
                      <span className="hero-paper grid h-32 place-items-center rounded-md border-2 shadow-[4px_4px_0_#1a1714]">
                        <Image src="/brand/beag-mark.png" alt="" width={76} height={76} />
                      </span>
                      <span className="flex items-center gap-2">{group.feature.title} <ArrowRight size={16} /></span>
                    </Link>
                    <div className="grid flex-1 grid-cols-2 content-start gap-x-10 gap-y-4">
                      {group.links.map(link => (
                        <MenuPrimitive.Link key={link.href} asChild>
                          <Link href={link.href} className="flex items-center gap-3 rounded-xl p-2 transition hover:translate-x-1 hover:bg-[#fffaf4] focus:bg-[#fffaf4]">
                            <span className="grid size-10 shrink-0 place-items-center rounded border-2 bg-[#fde3c8] shadow-[2px_2px_0_#1a1714]"><link.icon size={20} /></span>
                            <span><b className="block font-semibold">{link.title}</b><small className="block text-sm text-[#5b4a3d]">{link.description}</small></span>
                          </Link>
                        </MenuPrimitive.Link>
                      ))}
                    </div>
                  </div>
                </MenuPrimitive.Content>
              </MenuPrimitive.Item>
            ))}
          </MenuPrimitive.List>
        </MenuPrimitive.Root>
        <div className="hidden items-center gap-5 lg:flex">
          <a href="#solution-brief" className="flex items-center gap-2 font-semibold hover:underline"><FileText size={17} /> Get the brief</a>
          <Link href="/contact" className={contactClass}>Talk to the studio</Link>
        </div>
        <button type="button" aria-controls="home-menu" aria-label={mobile ? 'Close navigation' : 'Open navigation'} aria-expanded={mobile}
          className="grid size-11 place-items-center lg:hidden" onClick={() => setMobile(!mobile)}>
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
      {mobile && (
        <nav id="home-menu" aria-label="Primary" className="max-h-[calc(100dvh-9rem)] overflow-y-auto border-t border-black/10 px-5 pb-6 lg:hidden">
          {GROUPS.map(group => (
            <details key={group.name} className="border-b border-black/10 py-3" open={group.name === 'Explore'}>
              <summary className="cursor-pointer py-1 font-semibold">{group.name}</summary>
              {group.links.map(link => <Link key={link.href} href={link.href} className="flex items-center gap-3 py-2"><link.icon size={18} />{link.title}</Link>)}
            </details>
          ))}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <a href="#solution-brief" className="font-semibold underline">Get the brief</a>
            <Link href="/contact" className={contactClass}>Talk to the studio</Link>
          </div>
        </nav>
      )}
      {menu && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-full -z-10 hidden h-screen bg-black/15 backdrop-blur-sm lg:block" />}
    </header>
  )
}
