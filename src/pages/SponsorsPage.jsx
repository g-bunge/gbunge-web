import { useCallback, useState } from 'react'
import Reveal from '../components/ui/Reveal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import PageHero from '../components/ui/PageHero.jsx'
import Button from '../components/ui/Button.jsx'
import SponsorForm from '../components/ui/SponsorForm.jsx'
import PartnerPanel from '../components/ui/PartnerPanel.jsx'
import { ArrowUpRight, MailIcon } from '../components/ui/Icons.jsx'
import { partners } from '../data/sponsors.js'
import useLang from '../i18n/LanguageContext.js'
import cx from '../lib/cx.js'
import { url } from '../lib/url.js'
import { EMAIL } from '../data/site.js'

/* Main sponsors get a section of their own, as big tiles; everyone else shares the logo grid below it. */
const mains = partners.filter((p) => p.main)
const others = partners.filter((p) => !p.main)

/*
 * Empty cells that complete a grid's last row at each column count, as the visibility classes each one needs.
 * cols: [desktop, tablet, phone]
 */
const fillersFor = (count, cols) => {
  const missing = (n) => (n - (count % n)) % n
  const [desk, tab, phone] = cols.map(missing)
  return Array.from({ length: Math.max(desk, tab, phone) }, (_, k) =>
    cx(k < desk ? 'block' : 'hidden', k < tab ? 'tablet:block' : 'tablet:hidden', k < phone ? 'mobile:block' : 'mobile:hidden'),
  )
}
const mainFillers = fillersFor(mains.length, [4, 2, 1])
const fillers = fillersFor(others.length, [5, 3, 2])

/* the + in a tile's corner that says the logo opens more */
const plus =
  'absolute top-4 right-4 size-3 transition-[rotate] duration-400 ease-out group-hover/logo:rotate-90 mobile:top-3 mobile:right-3 before:absolute before:top-1/2 before:left-0 before:-mt-px before:h-0.5 before:w-full before:bg-fg-muted before:transition-colors before:duration-300 group-hover/logo:before:bg-brand-end after:absolute after:top-1/2 after:left-0 after:-mt-px after:h-0.5 after:w-full after:rotate-90 after:bg-fg-muted after:transition-colors after:duration-300 group-hover/logo:after:bg-brand-end'

/** One logo tile; `main` makes it a big one with a Main Sponsor label. */
function LogoTile({ partner, main = false, onOpen }) {
  return (
    <li className="border-r border-b border-line">
      <button
        type="button"
        className={cx(
          'group/logo relative grid w-full place-items-center transition-colors duration-300 hover:bg-surface focus-visible:bg-surface',
          main ? 'aspect-4/3 grid-cols-1 content-center justify-items-center gap-6 p-[10%] mobile:aspect-3/2' : 'aspect-3/2 p-[20%]',
        )}
        onClick={onOpen}
        aria-haspopup="dialog"
      >
        <span className={plus} aria-hidden />
        {partner.logo ? (
          <img
            className={cx('object-contain brightness-0 invert opacity-85', main ? 'max-h-36 w-[min(62%,380px)]' : 'size-full')}
            src={url(partner.logo)}
            alt={partner.name}
          />
        ) : (
          <span className="font-display text-24 font-bold tracking-tight opacity-85">{partner.name}</span>
        )}
        {main && <span className="font-ui text-12 font-semibold tracking-widest text-fg-muted uppercase">Main Sponsor</span>}
      </button>
    </li>
  )
}

/** /sponsors: current partners, why to sponsor us, and an inquiry form. */
export default function SponsorsPage() {
  const { lang, t } = useLang()
  const copy = t.sponsorsPage
  // the partner whose panel is open; `shownPartner` keeps the last one while the panel slides out
  const [open, setOpen] = useState(null)
  const [shownPartner, setShownPartner] = useState(0)
  if (open !== null && open !== shownPartner) setShownPartner(open)
  const close = useCallback(() => setOpen(null), [])

  return (
    <>
      <PageHero title="Our Sponsors" img="/images/hero-3.jpg" focus="64% 35%" alt={copy.heroAlt} />

      <main>
        {/*
          logos on hairline grids running the full width of the screen: no outer frame, the rules go edge to edge
          (the last column's right rule falls just past the screen), and empty cells fill out a short last row so
          its rule still reaches the edge. A click opens the details window.
        */}
        <section className="overflow-hidden pt-20 pb-28 tablet:pt-14">
          <Reveal className="mb-12 px-gutter text-center">
            <SectionHeading title="Main Sponsors" align="center" />
            <p className="mt-4 t-body break-keep text-fg-body">{copy.partnersLead}</p>
          </Reveal>
          <Reveal as="ul" className="grid w-[calc(100%+1px)] grid-cols-4 border-t border-line tablet:grid-cols-2 mobile:grid-cols-1">
            {mains.map((partner) => (
              <LogoTile key={partner.name} partner={partner} main onOpen={() => setOpen(partners.indexOf(partner))} />
            ))}
            {mainFillers.map((show, k) => (
              <li key={`filler-${k}`} className={cx('border-r border-b border-line', show)} aria-hidden />
            ))}
          </Reveal>

          <Reveal className="mt-28 mb-12 px-gutter text-center tablet:mt-20">
            <SectionHeading title="26/27 Sponsors" align="center" />
          </Reveal>
          <Reveal as="ul" className="grid w-[calc(100%+1px)] grid-cols-5 border-t border-line tablet:grid-cols-3 mobile:grid-cols-2">
            {others.map((partner) => (
              <LogoTile key={partner.name} partner={partner} onOpen={() => setOpen(partners.indexOf(partner))} />
            ))}
            {fillers.map((show, k) => (
              <li key={`filler-${k}`} className={cx('border-r border-b border-line', show)} aria-hidden />
            ))}
          </Reveal>
        </section>

        <PartnerPanel
          partner={partners[shownPartner]}
          shown={open !== null}
          lang={lang}
          labels={{ visit: copy.visit, support: copy.partnerSupport }}
          onClose={close}
        />

        {/* why us: the heading, four numbered points as cards, then a bar that leads to the inquiry form */}
        <section id="edge" className="px-gutter pt-6 pb-28 tablet:pb-18">
          {/* the heading with its line on the right of the same row */}
          <Reveal className="flex items-end justify-between gap-8 mobile:flex-col mobile:items-start mobile:gap-3">
            <SectionHeading title="Why G-BungE" />
            <p className="mb-1 t-body break-keep text-fg-body mobile:mb-0">{copy.edge.lead}</p>
          </Reveal>

          {/* the four points share hairlines, like the sponsor grid above: no fill, no gaps */}
          <ol className="mt-12 grid grid-cols-4 border-t border-l border-line laptop:grid-cols-2 mobile:grid-cols-1">
            {copy.edge.pillars.map((pillar, i) => (
              <Reveal as="li" key={pillar.title} className="border-r border-b border-line p-7 mobile:p-6" delay={i * 90}>
                <div className="flex items-start justify-between">
                  <span className="font-display text-44 leading-none font-semibold tracking-tight">{String(i + 1).padStart(2, '0')}</span>
                  <ArrowUpRight className="mt-1 size-5 text-fg-muted" />
                </div>
                <h3 className="mt-8 text-18 font-semibold break-keep">{pillar.title}</h3>
                <p className="mt-3 text-15 leading-6.5 break-keep text-fg-muted">{pillar.body}</p>
              </Reveal>
            ))}
          </ol>

          {/* a long bar under the cards: the ask, how to reach us, and the button to the form */}
          <Reveal className="mt-4 flex items-center gap-6 bg-surface px-7 py-6 tablet:flex-col tablet:items-start mobile:px-6">
            <MailIcon className="size-6 shrink-0 text-brand-end tablet:hidden" />
            <div className="flex-1">
              <p className="text-17 font-semibold">{copy.cta.title}</p>
              <p className="mt-1 text-15 break-keep text-fg-muted">{copy.reachUs(EMAIL)}</p>
            </div>
            <Button className="shrink-0" href="#contact">
              {copy.inquire}
            </Button>
          </Reveal>
        </section>

        <section
          id="contact"
          className="mx-gutter mb-30 grid grid-cols-[5fr_7fr] items-start gap-16 border border-brand/30 bg-raised px-16 py-20 tablet:grid-cols-1 tablet:gap-10 tablet:px-10 tablet:py-14 mobile:mx-0 mobile:mb-20 mobile:px-gutter"
        >
          <Reveal className="sticky top-30 tablet:static">
            <h2 className="font-display text-cta-title leading-[1.15] font-semibold tracking-tight break-keep">{copy.cta.title}</h2>
            <p className="t-body mt-6 mb-8 break-keep">{copy.cta.body}</p>
            <a className="inline-flex items-center gap-2.5 font-ui text-16 font-medium text-fg-body transition-colors duration-300 hover:text-fg" href={`mailto:${EMAIL}`}>
              <MailIcon className="size-5" />
              {EMAIL}
            </a>
          </Reveal>
          <Reveal delay={150}>
            <SponsorForm />
          </Reveal>
        </section>
      </main>
    </>
  )
}
