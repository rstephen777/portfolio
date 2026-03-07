import Image from "next/image";

export default function Home() {
  return (
    <div className="site-shell min-h-screen bg-[#12110f] text-white">
      <main className="site-main">
        <section id="hero" className="section section-hero">
          <div className="mx-auto min-h-screen w-full max-w-[1400px] overflow-hidden px-6 pb-[120px] pt-[247px] md:px-8">
            <div className="grid min-h-[460px] items-center gap-16 lg:grid-cols-[minmax(0,646px)_minmax(0,1fr)]">
              <div>
                <p className="relative -top-3 mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/70 bg-emerald-400/20 px-4 py-3 font-[var(--font-dm-sans)] text-sm font-semibold uppercase leading-none tracking-[0.04em] text-emerald-200">
                  <span className="relative inline-flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-300" />
                  </span>
                  AVAILABLE FOR GAME NIGHTS <span>🎮</span>
                </p>
                <h1 className="font-[var(--font-playfair-display)] text-[52px] leading-[96px] font-bold tracking-normal text-[#c9c9c9] md:text-[80px]">
                  A problem solver with an <span className="text-primary italic">aesthetic</span> sense.
                </h1>

                <div className="mt-8 flex flex-wrap gap-4 font-[var(--font-dm-sans)] text-xl leading-[1.3] font-medium tracking-normal md:text-2xl md:leading-none">
                  <p>I observe deeply.</p>
                  <p>I design quietly.</p>
                  <p>I overthink regularly.</p>
                </div>
              </div>

              <aside className="relative mx-auto w-full max-w-[520px] lg:mr-[-20px] lg:justify-self-end">
                <p
                  className="absolute left-4 top-[-54px] z-10 w-fit rounded-full bg-primary px-5 py-2 text-[20px] font-bold italic text-black shadow-[0_6px_20px_rgba(0,0,0,0.3)]"
                  style={{ fontFamily: "var(--font-playfair-display), serif" }}
                >
                  Reuben Stephen
                  <span className="absolute bottom-[-5px] right-8 h-3 w-3 rotate-45 rounded-[2px] bg-primary" />
                </p>

                <div className="relative rotate-[-4deg] overflow-hidden rounded-[28px] border-2 border-[#e5e5e5] bg-[#1a1a1a] shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:rotate-[-2deg]">
                  <Image
                    src="/profile-photo.png"
                    alt="Reuben Stephen"
                    width={800}
                    height={1000}
                    className="h-[380px] w-full object-cover md:h-[440px]"
                  />
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="section-2" className="section section-2">
          <div>
            <div className="mx-auto w-full max-w-[1400px] px-6 py-24 md:px-8">
              <h2 className="font-[var(--font-dm-sans)] text-2xl font-semibold text-white/70">
                Section 2
              </h2>
            </div>
          </div>
        </section>

        <section id="section-3" className="section section-3">
          <div className="mx-auto w-full max-w-[1400px] px-6 py-24 md:px-8">
            <h2 className="font-[var(--font-dm-sans)] text-2xl font-semibold text-white/70">
              Section 3
            </h2>
          </div>
        </section>
      </main>
    </div>
  );
}
