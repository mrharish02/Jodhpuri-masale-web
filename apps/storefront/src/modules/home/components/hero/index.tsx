import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#fbf7ef]">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#f0dfc2]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#ead2bd]/30 blur-3xl" />

      <div className="content-container relative">
        <div className="grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-2 lg:gap-8 lg:py-20">
          {/* Left: Brand message */}
          <div className="relative z-10 max-w-xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#e8d8c3] bg-white/70 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#a52a2a]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#805b3d]">
                A little taste of Rajasthan
              </span>
            </div>

            <h1 className="font-serif text-5xl font-semibold leading-[1.08] tracking-tight text-[#421919] sm:text-6xl lg:text-[76px]">
              Bring home
              <br />
              the taste of
              <br />
              <span className="relative inline-block text-[#a52a2a]">
                Jodhpur.
                <span className="absolute -bottom-1 left-0 h-[5px] w-[85%] rounded-full bg-[#d7a34a]/70" />
              </span>
            </h1>

            <p className="mt-8 max-w-md text-base leading-8 text-[#75685a] sm:text-lg">
              Discover the flavours that make every meal special.
              Explore our range of spices, inspired by the rich food
              traditions of Rajasthan and made for your everyday kitchen.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <LocalizedClientLink
                href="/store"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#842323] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#842323]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#641919] hover:shadow-xl"
              >
                Explore Our Spices
                <span aria-hidden="true">→</span>
              </LocalizedClientLink>

              <LocalizedClientLink
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-[#d9c7b1] px-7 py-4 text-sm font-semibold text-[#542c25] transition-colors hover:border-[#842323] hover:bg-white"
              >
                Our Story
              </LocalizedClientLink>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#e8dccb] pt-6 text-xs font-semibold uppercase tracking-[0.15em] text-[#8b7967]">
              <span>Chilli</span>
              <span className="h-1 w-1 rounded-full bg-[#bd9864]" />
              <span>Turmeric</span>
              <span className="h-1 w-1 rounded-full bg-[#bd9864]" />
              <span>Coriander</span>
              <span className="h-1 w-1 rounded-full bg-[#bd9864]" />
              <span>And more</span>
            </div>
          </div>

          {/* Right: Spice-inspired visual */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#e9d6b9] shadow-2xl shadow-[#633b23]/15">
              {/* Layered background */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,#f9e9cb_0%,transparent_48%),linear-gradient(145deg,#e8d0ad,#c99b70)]" />

              <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/30" />
              <div className="absolute -right-6 -top-10 h-52 w-52 rounded-full border border-white/30" />

              {/* Spice bowls */}
              <div className="absolute left-[8%] top-[14%] h-36 w-36 rounded-full bg-[#a52a2a] shadow-xl shadow-[#5e251b]/25 sm:h-44 sm:w-44">
                <div className="absolute inset-[12%] rounded-full bg-[#d64a32] shadow-inner" />
                <div className="absolute inset-[22%] rounded-full bg-[#a82c20]" />
                <div className="absolute inset-[32%] rounded-full bg-[#d15a36]" />
              </div>

              <div className="absolute right-[7%] top-[18%] h-32 w-32 rounded-full bg-[#a77b35] shadow-xl shadow-[#5e451e]/25 sm:h-40 sm:w-40">
                <div className="absolute inset-[12%] rounded-full bg-[#e0b83c] shadow-inner" />
                <div className="absolute inset-[24%] rounded-full bg-[#c99b20]" />
                <div className="absolute inset-[34%] rounded-full bg-[#e5bd42]" />
              </div>

              <div className="absolute bottom-[12%] left-[28%] h-36 w-36 rounded-full bg-[#66713d] shadow-xl shadow-[#35401f]/25 sm:h-44 sm:w-44">
                <div className="absolute inset-[12%] rounded-full bg-[#9b9c55] shadow-inner" />
                <div className="absolute inset-[24%] rounded-full bg-[#737d3d]" />
                <div className="absolute inset-[34%] rounded-full bg-[#b3a45b]" />
              </div>

              {/* Floating decorative elements */}
              <div className="absolute left-[43%] top-[10%] h-4 w-4 rotate-45 rounded-sm bg-[#8b2525]/80" />
              <div className="absolute bottom-[15%] right-[12%] h-5 w-5 rounded-full bg-[#d6a13f]" />
              <div className="absolute right-[35%] top-[52%] h-3 w-3 rounded-full bg-[#8b2525]/70" />

              {/* Caption */}
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/50 bg-[#fffaf0]/85 p-4 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#98754e]">
                  From our kitchen to yours
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#4a211b] sm:text-2xl">
                  A world of flavour in every pinch.
                </p>
              </div>
            </div>

            {/* Floating brand label */}
            <div className="absolute -left-3 top-1/2 hidden -translate-y-1/2 rounded-full border border-[#e8d8c3] bg-[#fffaf2] px-4 py-3 text-xs font-semibold text-[#842323] shadow-lg sm:block">
              JODHPURI MASALE
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
