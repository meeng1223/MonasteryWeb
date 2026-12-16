import { Link } from "react-router-dom";
import { useJsonLd, breadcrumbList } from "../lib/jsonLd.js";
import { useLang, t } from "../lib/i18n.jsx";

const APPS = [
  {
    name: "Nyingmapa Calendar",
    href: "https://nyingmapacalendar.app/",
    image: "/images/apps/app-cal.jpg",
    status: "Free · web and Android",
    live: true,
    tag: "The Tibetan lunar calendar of the Nyingma tradition",
    text: "Tibetan lunar dates, sacred days and festivals of the Nyingma tradition, in English and Tibetan, with practice reminders, lineage events and prayers.",
    play: "https://play.google.com/store/apps/details?id=org.vajralotusfoundation.nyingmapacalendar",
    privacy: "/calendar-privacy",
  },
  {
    name: "NamkhaZoe",
    href: "https://namkhazoe.com/",
    image: "/images/apps/app-zoe.jpg",
    status: "Free",
    live: true,
    tag: "The Tibetan library of Dundul Raptenling",
    text: "The monastery's free digital library: Tibetan texts, collected works, empowerment texts, audio teachings and videos, collected by Lama Sonam Tashi Rinpoche.",
  },
  {
    name: "Tashi",
    href: "https://tashiapp.web.app/",
    image: "/images/apps/app-tashi.jpg",
    status: "Free · try it in your browser",
    live: true,
    tag: "A quiet place for your daily practice",
    text: "A mala counter, mantra chanting, prayers in Tibetan with phonetics and translation, the Tibetan calendar and guided meditation. No sign-in needed.",
  },
  {
    name: "Sonam AI",
    href: "https://sonam-ai.web.app/",
    image: "/images/apps/app-sonam.jpg",
    status: "Coming soon · iPhone and Android",
    live: false,
    tag: "A little wisdom. A helping hand.",
    text: "A friendly AI helper for Tibetan Buddhist practice: ask about the Dharma, the Tibetan calendar and Tibet, and get gentle reminders for your practice.",
  },
  {
    name: "Pekoe",
    href: "https://pekoe-tshangla.web.app/",
    image: "/images/apps/app-pekoe.jpg",
    status: "Coming soon",
    live: false,
    tag: "Tshangla dictionary from Pemakö",
    text: "A Tshangla dictionary from Pemakö, the sacred land of Guru Padmasambhava: over 2,300 words with Tibetan and English meanings, on any phone, even offline.",
  },
];

const TRAIL = [{ label: "Home", to: "/" }, { label: "Buddhist Apps" }];

// Same layout as vajralotusfoundation.org/apps: a plain heading, then one wide
// card per app (picture left, text right; stacked on phones), then a support band.
export default function Apps() {
  const { lang } = useLang();
  useJsonLd("breadcrumb", breadcrumbList(TRAIL, lang, (s) => t(s, lang)));
  return (
    <main className="page-apps bg-cream">
      <section className="max-w-[1100px] mx-auto px-6 pt-10 md:pt-16 pb-8 md:pb-12">
        <nav className="flex flex-wrap items-center gap-2 font-caption text-caption text-ink-light mb-6">
          <Link className="hover:text-maroon transition-colors" to="/">Home</Link>
          <span className="opacity-50">/</span>
          <span className="text-maroon font-medium">Buddhist Apps</span>
        </nav>
        <p className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-gold-dark mb-3">Buddhist Apps</p>
        <h1 className="font-page-banner text-[34px] sm:text-[44px] md:text-[54px] leading-[1.1] text-maroon max-w-[18ch] mb-4">Buddhist Apps for Daily Practice and Study</h1>
        <p className="font-body-md text-lg md:text-xl leading-relaxed text-ink-light max-w-[62ch]">
          Apps for Tibetan Buddhist practitioners, made with Dundul Raptenling Monastery: the Tibetan calendar, a library of teachings, a daily practice companion, a friendly AI helper and a dictionary of the Tshangla language.
        </p>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 pb-16 md:pb-24">
        <div className="grid gap-6">
          {APPS.map((app) => (
            <article key={app.name} className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-2 p-3 md:p-4 bg-white border border-gold/20 rounded-2xl shadow-sm">
              <a href={app.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="block rounded-xl overflow-hidden border border-gold/20">
                <img loading="lazy" decoding="async" alt="" width="800" height="420" className="block w-full h-auto aspect-[40/21] object-contain" src={app.image} />
              </a>
              <div className="flex flex-col items-start justify-center px-3 py-4 md:px-6 md:py-5">
                <p className={`inline-block rounded-full px-3 py-[7px] mb-3.5 font-sans text-[11px] leading-none font-semibold tracking-[0.1em] uppercase ${app.live ? "bg-[#e7f1e4] text-[#2f5f2a]" : "bg-[#fbf0d9] text-[#8a5a00]"}`}>{app.status}</p>
                <h2 className="font-section-heading text-[26px] md:text-[32px] leading-tight text-maroon">{app.name}</h2>
                <p className="font-serif italic text-lg text-gold-dark mt-1 mb-3">{app.tag}</p>
                <p className="font-body-md text-base leading-relaxed text-ink-light max-w-[56ch]">{app.text}</p>
                <div className="flex flex-wrap items-center gap-3 mt-5">
                  <a href={app.href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-button-text text-sm transition-colors ${app.live ? "bg-maroon text-white hover:bg-maroon-dark" : "border border-maroon text-maroon hover:bg-maroon hover:text-white"}`}>
                    <span>{`Visit ${app.name}`}</span>
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                  </a>
                  {app.play && (
                    <a href={app.play} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-gold/50 text-ink-mid font-button-text text-sm hover:border-maroon hover:text-maroon transition-colors">
                      <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                      Google Play
                    </a>
                  )}
                </div>
                {app.privacy && (
                  <Link to={app.privacy} className="mt-4 font-caption text-caption text-ink-light underline hover:text-maroon transition-colors">App privacy policy</Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-maroon py-14 md:py-16">
        <div className="max-w-[1100px] mx-auto px-6 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="font-label-eyebrow text-label-eyebrow uppercase tracking-[0.2em] text-gold mb-3">Keep the apps free</p>
            <h2 className="font-section-heading text-[28px] md:text-[34px] text-white mb-2">Every app is free to use</h2>
            <p className="font-body-md text-[#e2d0bd] max-w-[52ch]">If they help your practice, a gift supports the monastery and its young monks.</p>
          </div>
          <Link to="/support" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-maroon-dark font-button-text hover:bg-gold-light transition-colors">
            <span className="material-symbols-outlined text-[18px]">favorite</span>
            Make an offering
          </Link>
        </div>
      </section>
    </main>
  );
}
