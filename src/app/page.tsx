const today = new Date().toLocaleDateString("mn-MN", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const sideStories = [
  // {
  //   kicker: "Эдийн засаг",
  //   title: "Үндэсний банк бодлогын хүүгээ 11 хувь хүртэл бууруулжээ",
  //   body:
  //     "Инфляц төлөвлөсөн хэмжээнд хүрсэн нь Монголбанкийг бодлогын хүүгээ хоёр дахь сар дараалан бууруулах нөхцөлийг бүрдүүлсэн гэж Ерөнхийлөгчийн Зөвлөл өнөөдөр мэдэгдлээ.",
  // },
  {
    kicker: "Дэд бүтэц",
    title: "Багануурын чиглэлийн өндөр хурдны зам энэ намар ашиглалтад орно",
    body:
      "Нийт 87 километр уртын замын ажил 94 хувийн гүйцэтгэлтэй явагдаж байгааг Зам тээврийн хөгжлийн яамнаас албан ёсоор баталгаажуулжээ.",
  },
];

const briefs = [
  {
    section: "Улс төр",
    title: "УИХ-ын намрын чуулган маргааш нээгдэнэ",
    body:
      "Энэ удаагийн чуулганаар нийт 47 хуулийн төсөл хэлэлцэгдэхээр товлогдлоо. Тэргүүлэх асуудал нь Татварын ерөнхий хуулийн нэмэлт, өөрчлөлт байх төлөвтэй.",
  },
  {
    section: "Гадаад",
    title: "Монгол—Япон чөлөөт худалдааны хэлэлцээр өргөжинө",
    body:
      "Токио хотноо хоёр улсын Гадаад харилцааны сайд нар уулзаж, хэлэлцээрийн хүрээг автомашин, цахим бараа бүтээгдэхүүн рүү тэлэх санамж бичигт гарын үсэг зурлаа.",
  },
  {
    section: "Технологи",
    title: "Монгол хэлний нейрон орчуулагч нээлттэй ашиглалтад орлоо",
    body:
      "МУИС-ийн судлаачдын хамтран хөгжүүлсэн загвар 12 хэлээр орчуулга хийх боломжтой бөгөөд анхны долоо хоногт 200 мянга гаруй хэрэглэгч ашиглажээ.",
  },
  {
    section: "Спорт",
    title: "Монголын шигшээ багийн залуучууд А.Х.А.Т-д хүрэл медаль хүртлээ",
    body:
      "Бангкок хотноо болсон тэмцээний 65 кг жинд тэмцсэн Б.Тэмүүлэн анхны олон улсын медалиа өргөн барьж, дасгалжуулагч Б.Доржсүрэнд зориулжээ.",
  },
  {
    section: "Соёл",
    title: "Үндэсний урлагийн их театр Б.Ринчений 120 жилийн ойг тэмдэглэлээ",
    body:
      "“Үүрийн туяа” жүжгийн шинэ найруулга 1,200 үзэгчтэй танхимд тоглож, шүүмжлэгчид “орчин үеийн уншлага”-ыг өндөр үнэлсэн.",
  },
  {
    section: "Боловсрол",
    title: "Их сургуулиудын элсэлтийн журамд өөрчлөлт оруулна",
    body:
      "Боловсрол, шинжлэх ухааны яам 2027 оноос ерөнхий шалгалтын оноог тав, биш, харин дөрвөн хэсэгт хувааж тооцох төсөл боловсруулж байна.",
  },
];

const weather = [
  { city: "Улаанбаатар", high: -8, low: -19, icon: "☁︎" },
  { city: "Дархан", high: -11, low: -22, icon: "❄︎" },
  { city: "Эрдэнэт", high: -10, low: -21, icon: "❄︎" },
  { city: "Чойбалсан", high: -7, low: -18, icon: "☀︎" },
  { city: "Ховд", high: -14, low: -24, icon: "❄︎" },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 sm:py-12">
      <div className="flex items-center justify-between border-b border-black/70 pb-2 text-[11px] uppercase tracking-[0.2em] text-zinc-700">
        <span>{today}</span>
        <span className="hidden sm:inline">№ 24,318 · Цуврал XXII</span>
        <span>Үнэ: 1,500₮</span>
      </div>

      <header className="border-b-4 border-double border-black/80 pt-6 pb-4 text-center">
        <p className="font-display text-[10px] uppercase tracking-[0.5em] text-zinc-700">
          Үндэсний өдөр тутмын сонин · 1924 оноос
        </p>
        <h1 className="font-display text-6xl font-black uppercase leading-none tracking-tight sm:text-8xl">
          Өглөөний Сонин
        </h1>
        <p className="mt-3 font-display italic text-zinc-700">
          “Үнэн мэдээ, мөн чанарын сэтгүүл зүй”
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-b border-black/40 py-2 font-display text-[12px] uppercase tracking-widest">
        <a href="#">Нүүр</a>
        <a href="#">Улс төр</a>
        <a href="#">Эдийн засаг</a>
        <a href="#">Гадаад</a>
        <a href="#">Соёл</a>
        <a href="#">Спорт</a>
        <a href="#">Технологи</a>
        <a href="#">Бодлого</a>
      </div>

      <section className="grid grid-cols-1 gap-8 border-b border-black/30 py-8 lg:grid-cols-12">
        <article className="lg:col-span-8 lg:border-r lg:border-black/30 lg:pr-8">
          <p className="font-display text-[11px] uppercase tracking-[0.25em] text-red-800">
            Онцлох мэдээ · Дэд бүтэц
          </p>
          <h2 className="mt-2 font-display text-4xl font-black leading-[1.05] sm:text-5xl">
            Улаанбаатарт шинэ метроны эхний шугам албан ёсоор нээгдлээ
          </h2>
          <p className="mt-3 font-display text-lg italic text-zinc-700">
            Баянзүрх—Сонгинохайрхан чиглэлийн 16.4 километр газар доорх замаар өдөрт
            120 мянган зорчигч тээвэрлэх төлөвлөгөөтэй
          </p>
          <p className="mt-3 text-[12px] uppercase tracking-widest text-zinc-600">
            Б. Ариунаа · Хотын мэдээний редактор
          </p>

          <div className="mt-6 aspect-[16/9] w-full bg-gradient-to-br from-zinc-800 via-zinc-600 to-zinc-400">
            <div className="flex h-full items-end p-4 text-[11px] uppercase tracking-widest text-white/90">
              Зураг: Х.Ганбат / Өглөөний Сонин
            </div>
          </div>

          <div className="mt-6 text-justify text-[15px] leading-[1.7] columns-1 sm:columns-2 gap-8">
            <p>
              <span className="float-left mr-2 font-display text-6xl font-black leading-[0.85]">
                У
              </span>
              лаанбаатар хотын Засаг даргын тамгын газар, БНХАУ-ын CRCC компанийн
              хамтран барьсан метроны эхний шугам өчигдөр оройноос албан ёсоор
              үйлчилгээгээ эхлүүлсэн билээ. Нээлтийн ёслолд Ерөнхий сайд, нийслэлийн
              удирдлагууд оролцож, иргэдэд зориулсан анхны үнэгүй явалт зохион
              байгуулагдлаа.
            </p>
            <p className="mt-3">
              Метроны төсөл 2018 онд хөрөнгөрж, нийт 1.4 их наяд төгрөгийн зардал
              шаардсан хэдий ч ашиглалтын эхний жилд нийслэлийн агаарын бохирдол 18
              хувиар буурна гэсэн тооцоог Орчны мониторингийн төв танилцууллаа.
            </p>
            <p className="mt-3">
              “Энэ бол зөвхөн тээврийн төсөл биш, харин Улаанбаатар хотын ирээдүйн
              амьдралын чанарын нэг чухал суурь” гэж Засаг дарга Х.Нямбаатар
              нээлтийн үг хэлэхдээ онцолжээ. Хоёр дахь шугамын зураг төслийн ажил
              ирэх сарын 15-нд эхэлнэ.
            </p>
            <p className="mt-3">
              Шинэ системийн билет нэг удаагийн зорчилт 800 төгрөг, сарын карт 38,000
              төгрөгийн үнэтэй бөгөөд оюутан, ахмадуудад 50 хувийн хөнгөлөлт үзүүлэх
              ажээ.
            </p>
          </div>
        </article>

        <aside className="space-y-6 lg:col-span-4">
          {sideStories.map((s) => (
            <article key={s.title} className="border-b border-black/30 pb-6 last:border-b-0">
              <p className="font-display text-[11px] uppercase tracking-[0.25em] text-zinc-700">
                {s.kicker}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold leading-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-justify text-[14px] leading-[1.65] text-zinc-800">
                {s.body}
              </p>
              <a href="#" className="mt-2 inline-block font-display text-[12px] uppercase tracking-widest underline">
                Үргэлжлүүлж унших →
              </a>
            </article>
          ))}

          <div className="border-2 border-black/80 p-4 text-center">
            <p className="font-display text-[10px] uppercase tracking-[0.3em] text-zinc-600">
              Зар сурталчилгаа
            </p>
            <p className="mt-2 font-display text-2xl font-bold leading-tight">
              Газар, орон сууцны үнэгүй үнэлгээ
            </p>
            <p className="mt-2 text-[13px] italic">
              Мөнгөн өргөө ХХК · 50 жилийн туршлагатай · 7000-2424
            </p>
          </div>
        </aside>
      </section>

      <section className="border-b border-black/30 py-8">
        <div className="mb-6 flex items-baseline justify-between border-b border-black/30 pb-2">
          <h2 className="font-display text-2xl font-black uppercase tracking-widest">
            Дотоодын мэдээ
          </h2>
          <span className="font-display text-[12px] uppercase tracking-widest text-zinc-600">
            Хуудас A2
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {briefs.map((b) => (
            <article key={b.title} className="border-t border-black/20 pt-4">
              <p className="font-display text-[11px] uppercase tracking-[0.25em] text-red-800">
                {b.section}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold leading-snug">
                {b.title}
              </h3>
              <p className="mt-2 text-justify text-[14px] leading-[1.65] text-zinc-800">
                {b.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 border-b border-black/30 py-8 lg:grid-cols-3">
        <article className="border-2 border-black/80 p-6 lg:col-span-2">
          <p className="font-display text-[11px] uppercase tracking-[0.3em] text-zinc-600">
            Редакторын үг
          </p>
          <blockquote className="mt-3 font-display text-3xl font-bold italic leading-tight">
            “Сэтгүүл зүйн үнэ цэн нь баримтад биш, харин баримтыг хэрхэн уншигчид
            хүргэхэд оршино.”
          </blockquote>
          <p className="mt-4 font-display text-[12px] uppercase tracking-widest">
            — Д. Энхбаяр, Ерөнхий редактор
          </p>
          <p className="mt-4 text-justify text-[15px] leading-[1.7]">
            Дижитал зууны мэдээллийн урсгал бидний цаг үеийг хэт хурдтай болгож,
            гүн гүнзгий судалгаа, шалгасан баримт нь хуучирсан зүйл мэт сэтгэгдэл
            төрүүлж байна. Гэвч уншигч таны итгэлийг олох цорын ганц зам бол үнэн
            мэдээ.
          </p>
        </article>

        <aside className="border-2 border-black/80">
          <div className="border-b-2 border-black/80 bg-black px-4 py-2">
            <p className="font-display text-[12px] uppercase tracking-[0.3em] text-white">
              Цаг агаар · Маргааш
            </p>
          </div>
          <ul className="divide-y divide-black/20">
            {weather.map((w) => (
              <li key={w.city} className="flex items-center justify-between px-4 py-2">
                <span className="font-display font-bold">{w.city}</span>
                <span className="font-display text-2xl">{w.icon}</span>
                <span className="font-display tabular-nums">
                  {w.high}° / {w.low}°
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t-2 border-double border-black/80 px-4 py-3 text-[12px] italic">
            Ховд, Увс, Баян-Өлгий аймагт шуурганы анхааруулга.
          </div>
        </aside>
      </section>

      <footer className="pt-6 text-center font-display text-[11px] uppercase tracking-[0.25em] text-zinc-600">
        <p>Өглөөний Сонин · Улаанбаатар · 1924–{new Date().getFullYear()}</p>
        <p className="mt-1">
          Хэвлэлийн редакц · 11-р хороо, Бага тойруу 21 · Утас: 7000-2424
        </p>
      </footer>
    </main>
  );
}
