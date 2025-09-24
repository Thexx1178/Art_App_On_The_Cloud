import React, { useMemo, useState, useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";


// ---------- Demo data ----------
<div className="p-6 my-4 rounded-xl bg-emerald-500 text-white">
  Tailwind OK
</div>

const ITEMS = [
  {
    id: 1,
    title: "พฤกษาในหมู่ดาว",
    caption:
      "ชอบเพราะงานนี้เก็บรายละเอียดเล็ก ๆ น้อย ๆ ตั้งแต่ผีเสื้อ นก กบ ไปจนถึงบรรยากาศท้องฟ้าและหมู่ดาวด้านบน มันทำให้รู้สึกว่าโลกเล็กและโลกใหญ่ถูกถักทอเข้าด้วยกันในภาพเดียว สีเขียวทองกับน้ำเงินช่วยสร้างความอบอุ่นแต่ก็มีความลึกลับ แถมมองกี่ครั้งก็เจอรายละเอียดใหม่ ๆ ทำให้ภาพมีชีวิตอยู่เสมอ",
    color: "from-emerald-300 to-amber-400",
    imageUrl:
      "https://raw.githubusercontent.com/Thexx1178/art-app-on-the-cloud/main/61101.jpg",
  },
  {
    id: 2,
    title: "ภาพลวง",
    caption:
      "ภาพนี้เล่นกับการสะท้อนและเงา ทำให้เหมือนมองเห็นสิ่งที่ซ้อนทับกันหลายชั้น เกิดความรู้สึกไม่แน่ชัดระหว่างจริงกับลวงตา สีสันจัดจ้านช่วยดึงสายตาและสร้างความเคลื่อนไหวต่อเนื่อง รู้สึกท้าทายทุกครั้งที่พยายามมองหาความจริงในภาพ",
    color: "from-rose-300 to-rose-500",
    imageUrl:
      "https://raw.githubusercontent.com/Thexx1178/art-app-on-the-cloud/main/61102.jpg",
  },
  {
    id: 3,
    title: "ซากศิวิไลซ์ หมายเลข 15",
    caption:
      "เป็นงานที่ตีความถึงร่องรอยของอารยธรรมเก่า เศษซากอาคารและโครงสร้างถูกถ่ายทอดอย่างสงบ ไม่เร่งเร้า แต่เต็มไปด้วยบรรยากาศที่ชวนให้ย้อนคิดถึงกาลเวลา ภาพนี้ทำให้รู้สึกถึงความงามที่ยังคงอยู่แม้สิ่งปลูกสร้างจะเสื่อมสลายไปแล้ว",
    color: "from-sky-300 to-sky-500",
    imageUrl:
      "https://raw.githubusercontent.com/Thexx1178/art-app-on-the-cloud/main/61103.jpg",
  },
  {
    id: 4,
    title: "ทัศนียภาพใหม่",
    caption:
      "ชอบเพราะเป็นภาพที่เปิดมุมมองใหม่ให้กับภูมิทัศน์ที่คุ้นเคย ใช้เส้นและสีแบบทันสมัยมาจัดวางธรรมชาติอีกครั้งจนเกิดบรรยากาศร่วมสมัย รู้สึกเหมือนได้เห็นโลกเดิมในมุมที่ไม่เคยเห็นมาก่อน ภาพนี้ให้แรงบันดาลใจเรื่องการมองหาความสดใหม่จากสิ่งรอบตัว",
    color: "from-emerald-300 to-emerald-500",
    imageUrl:
      "https://raw.githubusercontent.com/Thexx1178/art-app-on-the-cloud/main/61104.jpg",
  },
  {
    id: 5,
    title: "แตกต่างอย่างสมดุล",
    caption:
      "เป็นงานที่เล่นกับองค์ประกอบที่แตกต่างกัน แต่จัดวางจนเกิดความสมดุลลงตัว ทั้งสีอุ่นและสีเย็น ทั้งเส้นตรงและเส้นโค้ง ความขัดแย้งถูกผสานให้กลายเป็นภาพที่นิ่งสงบ ทำให้รู้สึกถึงพลังของการอยู่ร่วมกันอย่างสมดุล",
    color: "from-amber-300 to-amber-500",
    imageUrl:
      "https://raw.githubusercontent.com/Thexx1178/art-app-on-the-cloud/main/61105%202.jpg",
  },
];

// ---------- Utils ----------
const cn = (...classes) => classes.filter(Boolean).join(" ");
const clampLoop = (i, n) => (i % n + n) % n; // safe modulo

// ---------- Head ----------
function HeadBar() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-800">
          Art App On the Cloud
        </h1>
      </div>
    </header>
  );
}

// ---------- Card ----------
function ArtCard({ item, onOpen }) {
  return (
    <figure
      className="group relative text-left cursor-pointer"
      onClick={() => onOpen(item)}
    >
      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-100 shadow">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className={cn("absolute inset-0 bg-gradient-to-br", item.color)} />
        )}

        {/* Hover caption overlay */}
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 via-black/30 to-transparent text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <div className="text-lg font-semibold mb-1 line-clamp-2">{item.title}</div>
          <p className="text-sm leading-relaxed opacity-90 line-clamp-4">{item.caption}</p>
        </figcaption>
      </div>
      {/* Always show title under the image */}
      <figcaption className="mt-3 text-left">
        <div className="text-xl font-semibold text-zinc-900">ชื่อภาพ : {item.title}</div>
      </figcaption>
    </figure>
  );
}

// ---------- Watch view (fullscreen + gestures) ----------
function WatchView({ items, index, setIndex, onBack }) {
  const n = items.length;
  const cur = items[clampLoop(index, n)];

  // Touch / pointer swipe
  const startX = useRef(null);
  const moved = useRef(false);

  const onPointerDown = (e) => {
    startX.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    moved.current = false;
  };
  const onPointerMove = (e) => {
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    if (startX.current != null && Math.abs(x - startX.current) > 10) moved.current = true;
  };
  const onPointerUp = (e) => {
    const x = e.clientX ?? e.changedTouches?.[0]?.clientX ?? 0;
    const dx = x - (startX.current ?? 0);
    const TH = 60; // swipe threshold
    if (dx > TH) setIndex((i) => clampLoop(i - 1, n));
    else if (dx < -TH) setIndex((i) => clampLoop(i + 1, n));
    startX.current = null;
  };

  // Wheel / trackpad horizontal scroll
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      if (e.deltaX > 10) setIndex((i) => clampLoop(i + 1, n));
      else if (e.deltaX < -10) setIndex((i) => clampLoop(i - 1, n));
    }
  };

  // Keyboard (left/right), Esc to close
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onBack();
      if (e.key === "ArrowRight") setIndex((i) => clampLoop(i + 1, n));
      if (e.key === "ArrowLeft") setIndex((i) => clampLoop(i - 1, n));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, onBack, setIndex]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 select-none"
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onTouchStart={onPointerDown}
      onTouchMove={onPointerMove}
      onTouchEnd={onPointerUp}
    >
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <img
          src={cur.imageUrl}
          alt={cur.title}
          className="max-h-full max-w-full object-contain cursor-grab"
          loading="eager"
          decoding="async"
          draggable={false}
        />
        <button
          onClick={onBack}
          className="absolute top-4 left-4 p-2 rounded-full bg-white/90 text-zinc-900 shadow hover:bg-white"
          aria-label="Back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4">
          <h1 className="text-2xl font-bold mb-2">{cur.title}</h1>
          <p className="text-base leading-relaxed">{cur.caption}</p>
        </div>
      </div>
    </div>
  );
}

// ---------- Home grid ----------
function HomeGrid({ items, onOpen }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-y-12">
        {items.map((it) => (
          <ArtCard key={it.id} item={it} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

// ---------- Root ----------
export default function ArtTube() {
  const [view, setView] = useState("home"); // 'home' | 'watch'
  const [currentIndex, setCurrentIndex] = useState(null); // number | null

  const indexMap = useMemo(() => {
    const m = new Map();
    ITEMS.forEach((it, idx) => m.set(it.id, idx));
    return m;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 text-zinc-900">
      <HeadBar />

      {view === "home" && (
        <HomeGrid
          items={ITEMS}
          onOpen={(it) => {
            setCurrentIndex(indexMap.get(it.id) ?? 0);
            setView("watch");
          }}
        />
      )}

      {view === "watch" && currentIndex != null && (
        <WatchView
          items={ITEMS}
          index={currentIndex}
          setIndex={setCurrentIndex}
          onBack={() => {
            setView("home");
            setCurrentIndex(null);
          }}
        />
      )}
    </div>
  );
}