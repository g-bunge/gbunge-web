import Slideshow from '../components/ui/Slideshow.jsx'
import { ChevronWide } from '../components/ui/Icons.jsx'
import LangToggle from '../components/ui/LangToggle.jsx'
import MobileMenu from '../components/layout/MobileMenu.jsx'
import useScrollY from '../hooks/useScrollY.js'
import useLang from '../i18n/LanguageContext.js'
import { heroImages } from '../data/hero.js'
import cx from '../lib/cx.js'
import { url } from '../lib/url.js'

/* which hero logo to show for now: 'santa' (Santa hat), 'reindeer' (antlers and red nose), both with | GIST, or null for the regular G-BungE | GIST logo */
const HOLIDAY_LOGO = 'santa'

export default function Hero() {
  const scrollY = useScrollY()
  const { lang, t } = useLang()

  const scrollToContent = () => {
    document.getElementById('sponsors')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header id="top" className="relative grid h-screen min-h-140 place-items-center overflow-hidden">
      <div
        className="absolute inset-[-2%_0_0] animate-hero-zoom overflow-hidden bg-bg will-change-transform after:absolute after:inset-0 after:z-1 after:bg-[linear-gradient(transparent_30%,rgb(0_0_0/0.5))]"
        style={{ transform: `translate3d(0, ${scrollY * 0.35}px, 0)` }}
      >
        {/* the ::after darkens the bottom edge so the next section blends in */}
        <Slideshow images={heroImages} />
      </div>
      {/* the bottom fades into the page colour, so scrolling on runs straight into the sponsors below; it sits outside the parallax layer so the fade stays put */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-1 h-[18%] bg-[linear-gradient(transparent,rgb(11_11_11/0.04)_40%,rgb(11_11_11/0.18)_75%,rgb(11_11_11/0.6))]" aria-hidden />

      <div className="relative z-1 flex -translate-y-3.5 flex-col items-center" style={{ opacity: Math.max(0, 1 - scrollY / 600) }}>
        <h1>
          {HOLIDAY_LOGO === 'santa' ? (
            <img className="w-[min(415px,72vw)] animate-hero-in" src={url('/images/logo-hero-holiday-gist.png')} alt="G-BungE | GIST" />
          ) : HOLIDAY_LOGO === 'reindeer' ? (
            <img className="w-[min(400px,69vw)] animate-hero-in" src={url('/images/logo-hero-reindeer-gist.png')} alt="G-BungE | GIST" />
          ) : (
            <img className="w-[min(395px,69vw)] animate-hero-in" src={url('/images/logo-hero.png')} alt="G-BungE | GIST" />
          )}
        </h1>
        {/* the negative right margin cancels the trailing letter-space so the line stays centred */}
        <p
          className={cx(
            'mt-6 animate-hero-in text-20 font-medium whitespace-nowrap text-white/92 mobile:text-13',
            lang === 'en' ? '-mr-[0.12em] tracking-[0.12em]' : '-mr-[0.24em] tracking-[0.24em]',
          )}
        >
          {t.hero.subtitle}
        </p>
      </div>

      <div className="absolute top-7 right-gutter z-2 flex items-center gap-1">
        <LangToggle />
        <MobileMenu />
      </div>

      <button className="absolute bottom-9 left-1/2 z-1 -ml-5 w-10 animate-hero-scroll text-fg" onClick={scrollToContent} aria-label="Scroll down">
        <ChevronWide className="h-5 w-10" />
      </button>
    </header>
  )
}
