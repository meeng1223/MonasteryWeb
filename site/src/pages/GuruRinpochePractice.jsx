import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";

const TIB_FONT = { fontFamily: '"Noto Serif Tibetan", "Noto Serif", serif' };

// The Seven-Line Prayer: Tibetan, phonetics, meaning.
const SEVEN_LINES = [
  ["ཧཱུྃ༔ ཨོ་རྒྱན་ཡུལ་གྱི་ནུབ་བྱང་མཚམས༔", "Hung, Orgyen yul gyi nubjang tsam", "Hung! On the northwest border of the land of Oddiyana,"],
  ["པདྨ་གེ་སར་སྡོང་པོ་ལ༔", "Pema gesar dongpo la", "in the heart of a lotus flower,"],
  ["ཡ་མཚན་མཆོག་གི་དངོས་གྲུབ་བརྙེས༔", "Yatsen chok gi ngödrub nyé", "you attained the wondrous, supreme accomplishment."],
  ["པདྨ་འབྱུང་གནས་ཞེས་སུ་གྲགས༔", "Pema Jungné zhé su drak", "You are renowned as the Lotus-Born,"],
  ["འཁོར་དུ་མཁའ་འགྲོ་མང་པོས་བསྐོར༔", "Khor du khandro mangpö kor", "surrounded by a retinue of many dakinis."],
  ["ཁྱེད་ཀྱི་རྗེས་སུ་བདག་བསྒྲུབ་ཀྱི༔", "Khyé kyi jesu dak drub kyi", "Following you, I will practise."],
  ["བྱིན་གྱིས་བརླབ་ཕྱིར་གཤེགས་སུ་གསོལ༔", "Jingyi lab chir shek su sol", "Please come and grant your blessings."],
  ["གུ་རུ་པདྨ་སིདྡྷི་ཧཱུྃ༔", "Guru Pema siddhi hung", "Guru Padma, grant accomplishment, hung!"],
];

const QUESTIONS = [
  ["What is the Seven-Line Prayer?", "A short prayer to Guru Padmasambhava, recited across all schools of Tibetan Buddhism and above all in the Nyingma tradition."],
  ["What does \"Guru Pema Siddhi Hung\" mean?", "It calls on Guru Padma (Padmasambhava) to grant accomplishment, siddhi."],
  ["When is Guru Rinpoche Day?", "The tenth day of every month of the Tibetan lunar calendar."],
];

export default function GuruRinpochePractice() {
  return (
    <div className="page-practice bg-cream text-ink">
      <style>{`
        .page-practice h2, .page-practice h3 { font-family: 'Noto Serif', serif; font-weight: 400; }
      `}</style>
      <PageBanner
        image="https://res.cloudinary.com/dvhwombxw/image/upload/f_auto,q_auto/v1782520072/monastery/wocwwpny7tf75yv8zfx9.jpg"
        eyebrow="Practice"
        title="Guru Rinpoche: Seven-Line Prayer and Mantra"
        trail={[{ label: "Home", to: "/" }, { label: "Practice" }, { label: "Guru Rinpoche" }]}
      />

      {/* Guru Rinpoche */}
      <section className="bg-white py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto space-y-base text-ink-mid text-[15px] md:text-[16px] leading-[1.8]">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight">Guru Rinpoche</h2>
          <p>Guru Padmasambhava, the Lotus-Born, is honoured as the second Buddha by the Nyingma tradition. In the eighth century he established Vajrayana Buddhism in Tibet and concealed teachings as terma, treasures to be revealed in later times.</p>
          <p>The Dudjom Tersar lineage held at Dundul Raptenling Monastery comes from such treasures, revealed by Dudjom Lingpa and His Holiness Dudjom Jigdral Yeshe Dorje.</p>
          <p>
            <Link className="text-maroon underline underline-offset-4 hover:text-gold-dark" to="/dudjom-rinpoche">Read about Dudjom Rinpoche</Link>
          </p>
        </div>
      </section>

      {/* The Seven-Line Prayer */}
      <section className="bg-cream py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight mb-base">The Seven-Line Prayer</h2>
          <p className="text-ink-mid text-[15px] md:text-[16px] leading-[1.8] mb-xl">The Seven-Line Prayer is the most widely recited prayer to Guru Rinpoche. It is said that when it is recited with devotion, Guru Rinpoche cannot help but come, like a mother hearing her child call.</p>
          <ol className="space-y-lg">
            {SEVEN_LINES.map(([tib, phon, meaning]) => (
              <li key={phon} className="border-l-2 border-gold/40 pl-base">
                <p lang="bo" className="text-maroon text-[22px] md:text-[26px] leading-[1.9]" style={TIB_FONT}>{tib}</p>
                <p className="italic text-ink text-[15px] md:text-[16px]">{phon}</p>
                <p className="text-ink-mid text-[15px] md:text-[16px]">{meaning}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The Vajra Guru mantra */}
      <section className="bg-maroon-dark py-2xl md:py-4xl px-base text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[28px] md:text-[32px] text-white mb-lg">The Vajra Guru Mantra</h2>
          <p lang="bo" className="text-gold-light text-[26px] md:text-[34px] leading-[1.9]" style={TIB_FONT}>ཨོཾ་ཨཱཿཧཱུྃ་བཛྲ་གུ་རུ་པདྨ་སིདྡྷི་ཧཱུྃ།</p>
          <p className="italic text-white text-lg md:text-xl mt-2">Om Ah Hung Benza Guru Pema Siddhi Hung</p>
          <p className="text-gold-light/90 text-[15px] md:text-[16px] leading-[1.8] mt-lg">The heart mantra of Guru Rinpoche, recited to invoke his blessing and the enlightened body, speech and mind of all the Buddhas.</p>
        </div>
      </section>

      {/* When to recite */}
      <section className="bg-white py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight mb-lg">When to Recite</h2>
          <ul className="list-disc pl-6 space-y-3 text-ink-mid text-[15px] md:text-[16px] leading-[1.8]">
            <li>Every day, as part of morning or evening practice.</li>
            <li>Especially on Guru Rinpoche Day, the tenth day of each Tibetan lunar month, when practitioners gather for prayers and offerings.</li>
            <li>Before journeys, at difficult times, and when dedicating merit for loved ones.</li>
          </ul>
        </div>
      </section>

      {/* Practise with the monastery */}
      <section className="bg-cream-dark py-2xl md:py-4xl px-base">
        <div className="max-w-max-width mx-auto">
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight mb-xl text-center">Practise with the Monastery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link to="/puja" className="block bg-white rounded-lg p-lg border border-gold/20 hover:border-gold transition-colors">
              <h3 className="text-xl text-maroon mb-2">Request a puja</h3>
              <p className="text-ink-mid text-[15px] leading-[1.7]">Ask the monks to perform a puja for yourself or your loved ones.</p>
            </Link>
            <a href="https://zangdokpalriodisha.com/light-offering" target="_blank" rel="noopener" className="block bg-white rounded-lg p-lg border border-gold/20 hover:border-gold transition-colors">
              <h3 className="text-xl text-maroon mb-2">Offer a butter lamp</h3>
              <p className="text-ink-mid text-[15px] leading-[1.7]">Offer light at Zangdok Palri on Guru Rinpoche Day.</p>
            </a>
            <a href="https://zangdokpalriodisha.com" target="_blank" rel="noopener" className="block bg-white rounded-lg p-lg border border-gold/20 hover:border-gold transition-colors">
              <h3 className="text-xl text-maroon mb-2">Zangdok Palri</h3>
              <p className="text-ink-mid text-[15px] leading-[1.7]">Guru Rinpoche's Copper-Colored Mountain is being completed at the monastery, with its consecration in March 2028.</p>
            </a>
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
        </div>
      </section>
    </div>
  );
}
