import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";

const TIB_FONT = { fontFamily: '"Noto Serif Tibetan", "Noto Serif", serif' };

// The Seven-Line Prayer: Tibetan, phonetics, meaning.
const SEVEN_LINES = [
  ["ཧཱུྂ༔ ཨོ་རྒྱན་ཡུལ་གྱི་ནུབ་བྱང་མཚམས༔", "Hung, O gyen yul gyi nub jang tsham", "Hung! In the northwest country of Orgyen,"],
  ["པདྨ་གེ་སར་སྡོང་པོ་ལ༔", "Ped ma ge sar dong po la", "in the pollen heart of a lotus,"],
  ["ཡ་མཚན་མཆོག་གི་དངོས་གྲུབ་བརྙེས༔", "Ya tshen chhog gyi ngoi drub nyey", "having discovered the most wonderful sublime spiritual attainments,"],
  ["པདྨ་འབྱུང་གནས་ཞེས་སུ་གྲགས༔", "Ped ma jung ney zhe su drag", "you are renowned as the Lotus Born."],
  ["འཁོར་དུ་མཁའ་འགྲོ་མང་པོས་བསྐོར༔", "Khor du kha dro mang poy kor", "Surrounded by a retinue of many dakinis,"],
  ["ཁྱེད་ཀྱི་རྗེས་སུ་བདག་སྒྲུབ་ཀྱི༔", "Khyed kyi jey su dag drub kyi", "following you, I practice."],
  ["བྱིན་གྱིས་རློབས་ཕྱིར་གཤེགས་སུ་གསོལ༔", "Jin gyiy lob chhir shek su sol", "Please come forth to bestow blessings."],
  ["གུ་རུ་པདྨ་སིདྡྷི་ཧཱུྂ༔", "Guru Ped ma sid dhi hung", ""],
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
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-xl items-start">
          <figure className="max-w-[300px] mx-auto w-full">
            <img
              src="/images/guru-padmasambhava.jpg"
              alt="Thangka of Guru Padmasambhava seated on a lotus"
              width="706"
              height="1026"
              loading="lazy"
              className="w-full h-auto rounded-lg border border-gold/40"
            />
            <figcaption className="text-center mt-3">
              <span lang="bo" className="block text-maroon text-[20px] leading-[1.9]" style={TIB_FONT}>གུ་རུ་པདྨ་འབྱུང་གནས།</span>
              <span className="block text-ink-mid text-[14px]">Guru Padma Sambhava</span>
            </figcaption>
          </figure>
          <div className="space-y-base text-ink-mid text-[15px] md:text-[16px] leading-[1.8]">
            <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight">Guru Rinpoche</h2>
            <p>Guru Padmasambhava, the Lotus-Born, is honoured as the second Buddha by the Nyingma tradition. In the eighth century he established Vajrayana Buddhism in Tibet and concealed teachings as terma, treasures to be revealed in later times.</p>
            <p>The Dudjom Tersar lineage held at Dundul Raptenling Monastery comes from such treasures, revealed by Dudjom Lingpa and His Holiness Dudjom Jigdral Yeshe Dorje.</p>
            <p>
              <Link className="text-maroon underline underline-offset-4 hover:text-gold-dark" to="/dudjom-rinpoche">Read about Dudjom Rinpoche</Link>
            </p>
          </div>
        </div>
      </section>

      {/* The Seven-Line Prayer */}
      <section className="bg-cream py-2xl md:py-4xl px-base">
        <div className="max-w-3xl mx-auto">
          <p lang="bo" className="text-maroon text-[22px] md:text-[26px] leading-[1.9]" style={TIB_FONT}>༄༅། ཚིག་བདུན་གསོལ་འདེབས།</p>
          <h2 className="text-[28px] md:text-[32px] text-maroon leading-tight mb-base">The Seven-Line Prayer</h2>
          <p className="text-ink-mid text-[15px] md:text-[16px] leading-[1.8] mb-xl">The Seven-Line Prayer is the most widely recited prayer to Guru Rinpoche. It is said that when it is recited with devotion, Guru Rinpoche cannot help but come, like a mother hearing her child call.</p>
          <ol className="space-y-lg">
            {SEVEN_LINES.map(([tib, phon, meaning]) => (
              <li key={phon} className="border-l-2 border-gold/40 pl-base">
                <p lang="bo" className="text-maroon text-[22px] md:text-[26px] leading-[1.9]" style={TIB_FONT}>{tib}</p>
                <p className="italic text-ink text-[15px] md:text-[16px]">{phon}</p>
                {meaning ? <p className="text-ink-mid text-[15px] md:text-[16px]">{meaning}</p> : null}
              </li>
            ))}
          </ol>
          <p className="mt-lg text-ink-mid text-[15px] md:text-[16px]">
            <span lang="bo" className="text-maroon text-[20px] mr-2" style={TIB_FONT}>ལན་གསུམ།</span>
            Recite three times.
          </p>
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
