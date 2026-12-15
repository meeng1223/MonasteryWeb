import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";

// Updated every year at the same address. Dates are from the monastery's
// Nyingma calendar (Fire Horse year 2153 ends 6 Feb 2027).
const DATES = [
  ["Year-end Gutor rituals begin", "Thursday 4 February 2027"],
  ["Gutor, 29th day of the 12th month: Black Hat Vajra Dance", "Friday 5 February 2027"],
  ["Losar, New Year's Day", "Sunday 7 February 2027"],
  ["Chötrul Düchen, Day of Miracles", "15th day of the first month"],
];

const QUESTIONS = [
  ["When is Losar 2027?", "Sunday 7 February 2027, the first day of the first Tibetan month."],
  ["Which Tibetan year begins at Losar 2027?", "The Female Fire Sheep year, Tibetan Royal Year 2154."],
  ["What is Gutor?", "The 29th day of the last month of the year, when homes and temples are cleaned, guthuk soup is eaten and the obstacles of the old year are ritually cast out."],
  ["What is Chötrul Düchen?", "The Day of Miracles on the 15th day of the first month, the last of the fifteen days of Losar season, when practitioners make offerings and pray."],
];

export default function Losar() {
  return (
    <div className="page-losar bg-cream text-ink">
      <style>{`
        .page-losar h2, .page-losar h3 { font-family: 'Noto Serif', serif; font-weight: 400; }
      `}</style>
      <PageBanner
        image="https://res.cloudinary.com/dvhwombxw/image/upload/f_auto,q_auto/v1782520072/monastery/wocwwpny7tf75yv8zfx9.jpg"
        eyebrow="Festival Calendar"
        title="Losar 2027: Tibetan New Year"
        trail={[{ label: "Home", to: "/" }, { label: "Calendar" }, { label: "Losar" }]}
      />

      {/* Date */}
      <section className="bg-white py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight mb-base">Losar 2027: the Tibetan New Year</h2>
          <p className="text-ink-mid text-[15px] md:text-[16px] leading-[1.8] mb-xl">Losar, the Tibetan New Year, begins on the first day of the first month of the Tibetan lunar calendar. In 2027 Losar falls on Sunday 7 February 2027 and opens the year of the Female Fire Sheep, Tibetan Royal Year 2154.</p>
          <table className="w-full text-left text-[15px] md:text-[16px] border-t border-gold/30">
            <tbody>
              {DATES.map(([what, when]) => (
                <tr key={what} className="border-b border-gold/30">
                  <th scope="row" className="py-3 pr-4 font-normal text-ink">{what}</th>
                  <td className="py-3 text-maroon whitespace-nowrap">{when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Meaning */}
      <section className="bg-cream py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto space-y-base text-ink-mid text-[15px] md:text-[16px] leading-[1.8]">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight">What Losar Means</h2>
          <p>Losar is a time to close the old year and begin the new one with a clean heart. In the days before, homes and temples are cleaned and offerings are prepared. On the evening of Gutor, families eat guthuk, a nine-ingredient soup, and symbolically cast out the obstacles and negativity of the past year.</p>
          <p>New Year's Day itself is spent making offerings, visiting the monastery, and greeting family and friends with "Losar Tashi Delek".</p>
          <p>The first fifteen days of the year are the month of miracles, ending on Chötrul Düchen, one of the four great Buddhist festivals. The tradition says that the effects of positive and negative actions are multiplied on this day, so practitioners make offerings, light lamps and recite prayers.</p>
        </div>
      </section>

      {/* At the monastery */}
      <section className="bg-maroon-dark py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto space-y-base text-gold-light/90 text-[15px] md:text-[16px] leading-[1.8]">
          <h2 className="text-[28px] md:text-[32px] text-white leading-tight">Losar at Dundul Raptenling Monastery</h2>
          <p>At Dundul Raptenling Monastery in Odisha, the sangha closes the year with the Gutor rituals, wrathful practices to repel the obstacles of the old year, which begin on 4 February 2027. On 5 February the monks perform the year-end Black Hat Vajra Dance.</p>
          <p>The new year is then welcomed over three days: Lama Losar, the New Year of the Guru; Gyalpo Losar, the King's New Year; and Chökyong Losar, the New Year of the Dharma Protectors.</p>
        </div>
      </section>

      {/* Join */}
      <section className="bg-cream-dark py-2xl md:py-4xl px-base">
        <div className="max-w-max-width mx-auto">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight mb-xl text-center">Join the New Year Prayers from Anywhere</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/puja" className="block bg-white rounded-lg p-lg border border-gold/20 hover:border-gold transition-colors">
              <h3 className="text-xl text-maroon mb-2">Request a puja for the New Year</h3>
              <p className="text-ink-mid text-[15px] leading-[1.7]">For yourself, your family, or loved ones who have passed away.</p>
            </Link>
            <Link to="/puja/butter-lamps" className="block bg-white rounded-lg p-lg border border-gold/20 hover:border-gold transition-colors">
              <h3 className="text-xl text-maroon mb-2">Offer butter lamps</h3>
              <p className="text-ink-mid text-[15px] leading-[1.7]">Offer light on Chötrul Düchen or at Losar, lit by the monks and dedicated to your loved ones.</p>
            </Link>
            <Link to="/contact" className="block bg-white rounded-lg p-lg border border-gold/20 hover:border-gold transition-colors">
              <h3 className="text-xl text-maroon mb-2">Visit the monastery</h3>
              <p className="text-ink-mid text-[15px] leading-[1.7]">Please write first so the monastery can advise on timing and accommodation.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-white py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight mb-lg">Questions</h2>
          <dl className="space-y-lg">
            {QUESTIONS.map(([q, a]) => (
              <div key={q}>
                <dt className="font-serif text-lg text-ink">{q}</dt>
                <dd className="text-ink-mid text-[15px] md:text-[16px] leading-[1.8] mt-1">{a}</dd>
              </div>
            ))}
          </dl>
          <p className="text-ink-light text-[13px] italic mt-xl">This page is updated every year at the same address. See also the <Link className="underline" to="/practice/guru-rinpoche">Seven-Line Prayer and mantra of Guru Rinpoche</Link>.</p>
        </div>
      </section>
    </div>
  );
}
