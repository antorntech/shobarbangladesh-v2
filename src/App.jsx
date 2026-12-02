import { useEffect, useState } from "react";

const districts = [
  "জেলা বেছে নিন",
  "ঢাকা",
  "চট্টগ্রাম",
  "রাজশাহী",
  "খুলনা",
  "বরিশাল",
  "সিলেট",
  "রংপুর",
  "ময়মনসিংহ",
];

const stories = [
  {
    quote: "বাংলাদেশ মানে আমার মায়ের মুখের ভাষা আর ভোরের আজান।",
    name: "সাদিয়া রহমান",
    place: "রংপুর",
    color: "bg-[#0d5439]",
  },
  {
    quote: "আমার কাছে বাংলাদেশ মানে—নদী পেরিয়ে ঘরে ফেরার পথ।",
    name: "মেহেদী হাসান",
    place: "বরিশাল",
    color: "bg-[#cf332d]",
  },
  {
    quote: "হাজারো ভিন্ন গল্প, তবু আমাদের পরিচয় একটাই।",
    name: "অর্পিতা দাস",
    place: "চট্টগ্রাম",
    color: "bg-[#c89536]",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
      <path d="m9 7 8 5-8 5V7Z" fill="currentColor" />
    </svg>
  );
}

function MapLoader({ leaving }) {
  return (
    <div
      className={`map-loader ${leaving ? "map-loader-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="সবার বাংলাদেশ লোড হচ্ছে"
    >
      <div className="map-loader-pattern" />
      <div className="relative flex flex-col items-center">
        <div className="map-loader-mark">
          <img
            src="/assets/bangladesh-loader-map.png"
            alt=""
            className="map-loader-map-image"
          />
          <img
            src="/assets/bangladesh-loader-map.png"
            alt=""
            aria-hidden="true"
            className="map-loader-map-glow"
          />
        </div>
        <p className="mt-7 font-display text-3xl font-bold text-white md:text-4xl">
          সবার বাংলাদেশ
        </p>
        <p className="mt-2 text-sm font-medium tracking-[.16em] text-white/55">
          এক দেশ · কোটি গল্প · এক পরিচয়
        </p>
        <div className="map-loader-progress mt-8">
          <span />
        </div>
      </div>
      <span className="absolute bottom-8 text-xs font-semibold tracking-[.18em] text-white/40">
        লোড হচ্ছে...
      </span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loaderLeaving, setLoaderLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => setLoaderLeaving(true), 1900);
    const hideTimer = window.setTimeout(() => setIsLoading(false), 2450);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = videoOpen || isLoading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [videoOpen, isLoading]);

  useEffect(() => {
    if (isLoading) return;

    const popupTimer = window.setTimeout(() => setVideoOpen(true), 300);
    return () => window.clearTimeout(popupTimer);
  }, [isLoading]);

  const scrollToForm = () => {
    setMenuOpen(false);
    document
      .querySelector("#participate")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="overflow-hidden bg-[#f7f3e9] text-[#12261d]">
      {isLoading && <MapLoader leaving={loaderLeaving} />}
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-[#123b2b]/10 bg-[#f8f4ea]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between px-5 md:px-8">
          <a
            href="#"
            className="flex items-center gap-3"
            aria-label="সবার বাংলাদেশ—হোম"
          >
            <span className="grid size-10 place-items-center rounded-full bg-[#0d5439] text-lg font-bold text-white shadow-[3px_3px_0_#d34038]">
              ব
            </span>
            <span className="font-display text-xl font-bold tracking-[-0.02em]">
              সবার বাংলাদেশ
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#about" className="transition-colors hover:text-[#c92f2a]">
              আমাদের গল্প
            </a>
            <a
              href="#stories"
              className="transition-colors hover:text-[#c92f2a]"
            >
              মানুষের কথা
            </a>
            <a href="#rules" className="transition-colors hover:text-[#c92f2a]">
              নিয়মাবলি
            </a>
          </div>
          <button
            onClick={scrollToForm}
            className="hidden items-center gap-2 rounded-full bg-[#101b16] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#cf332d] md:flex"
          >
            আপনার গল্প বলুন <ArrowIcon />
          </button>
          <button
            type="button"
            aria-label="মেনু"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid size-10 place-items-center rounded-full border border-[#123b2b]/20 md:hidden"
          >
            <span className="text-xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-[#123b2b]/10 bg-[#f8f4ea] px-5 py-5 md:hidden">
            <div className="flex flex-col gap-4 font-semibold">
              <a onClick={() => setMenuOpen(false)} href="#about">
                আমাদের গল্প
              </a>
              <a onClick={() => setMenuOpen(false)} href="#stories">
                মানুষের কথা
              </a>
              <a onClick={() => setMenuOpen(false)} href="#rules">
                নিয়মাবলি
              </a>
              <button
                onClick={scrollToForm}
                className="mt-2 rounded-full bg-[#0d5439] px-5 py-3 text-white"
              >
                আপনার গল্প বলুন
              </button>
            </div>
          </div>
        )}
      </nav>

      <section
        className="relative overflow-x-clip bg-cover bg-center bg-no-repeat pt-[74px]"
        style={{ backgroundImage: "url('/assets/bangladesh-story-map.png')" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(247,243,233,.98)_0%,rgba(247,243,233,.92)_39%,rgba(247,243,233,.33)_72%,rgba(247,243,233,.18)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#f7f3e9] to-transparent"
        />

        <div className="relative mx-auto grid min-h-[760px] max-w-[1320px] items-center gap-14 px-5 pb-24 pt-20 md:px-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-10 lg:pt-24">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#0d5439]/20 bg-white/55 px-4 py-2 text-xs font-bold text-[#0d5439] backdrop-blur">
              <span className="size-2 rounded-full bg-[#cf332d] animate-pulse" />
              এক দেশ · কোটি গল্প · এক পরিচয়
            </div>
            <h1 className="font-display text-[clamp(2.85rem,4.9vw,5.15rem)] font-bold leading-[1.02] tracking-[-0.04em] text-[#123b2b]">
              <span className="block whitespace-nowrap">আপনার কাছে</span>
              <span className="mt-2.5 block whitespace-nowrap text-[#cf332d]">
                বাংলাদেশ
              </span>
              <span className="mt-2.5 block whitespace-nowrap">মানে কী?</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-8 text-[#43564d]">
              মোবাইলটা হাতে নিন, মনের কথাটা বলুন। আপনার চোখে দেখা বাংলাদেশকে
              জানুক পুরো দেশ।
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={scrollToForm}
                className="group flex items-center gap-3 rounded-full bg-[#0d5439] px-7 py-4 font-bold text-white shadow-[0_8px_0_#083725] transition hover:-translate-y-1 hover:shadow-[0_12px_0_#083725]"
              >
                গল্প পাঠান{" "}
                <span className="transition-transform group-hover:translate-x-1">
                  <ArrowIcon />
                </span>
              </button>
              <button
                onClick={() => setVideoOpen(true)}
                className="flex items-center gap-3 rounded-full border border-[#123b2b]/20 bg-white/60 px-6 py-4 font-bold backdrop-blur transition hover:bg-white"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#cf332d] text-white">
                  <PlayIcon />
                </span>
                বিশেষ বার্তাটি দেখুন
              </button>
            </div>
          </div>

          <div className="hidden min-h-[520px] lg:block" aria-hidden="true" />
        </div>
        <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-bold uppercase tracking-[.2em] text-[#0d5439]/60 md:flex">
          নিচে দেখুন
          <span className="h-10 w-px bg-[#0d5439]/30" />
        </div>
      </section>

      <section id="about" className="relative px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid items-end gap-8 md:grid-cols-[1.2fr_.8fr]">
            <div>
              <span className="section-tag">কী বলবেন?</span>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-[-.035em] md:text-6xl">
                ছোট্ট একটি ভিডিওতে বলুন,{" "}
                <span className="text-[#cf332d]">আপনার বাংলাদেশ</span> কেমন।
              </h2>
            </div>
            <p className="max-w-md text-base leading-8 text-[#5a6862] md:justify-self-end">
              কোনো আনুষ্ঠানিকতা নেই। স্মৃতি, স্বপ্ন, মানুষ কিংবা মাটির গন্ধ—যে
              অনুভূতিটি বাংলাদেশকে আপনার কাছে বিশেষ করে, সেটিই শুনতে চাই আমরা।
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              [
                "০১",
                "ভাবুন",
                "আপনার গ্রাম, শহর, মানুষ কিংবা যে স্মৃতি আপনাকে দেশের কথা মনে করায়।",
              ],
              [
                "০২",
                "বলুন",
                "ফোনের ক্যামেরায় সর্বোচ্চ ২ মিনিটের একটি সহজ, স্বাভাবিক ভিডিও করুন।",
              ],
              [
                "০৩",
                "পাঠান",
                "নাম ও জেলার তথ্য দিয়ে ভিডিওটি আপলোড করুন ২৪ ডিসেম্বরের মধ্যে।",
              ],
            ].map(([number, title, text]) => (
              <article
                key={number}
                className="group relative overflow-hidden rounded-[28px] border border-[#123b2b]/12 bg-[#fffdf7] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(13,84,57,.12)] md:p-8"
              >
                <span className="font-display text-5xl font-bold text-[#0d5439]/12 transition group-hover:text-[#cf332d]/20">
                  {number}
                </span>
                <h3 className="mt-8 font-display text-3xl font-bold">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-[#627068]">{text}</p>
                <div className="absolute -bottom-9 -right-9 size-24 rounded-full border-[14px] border-[#0d5439]/5 transition group-hover:scale-125 group-hover:border-[#cf332d]/10" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="stories"
        className="bg-[#103d2c] px-5 py-20 text-white md:px-8 md:py-28"
      >
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="section-tag section-tag-light">মানুষের কথা</span>
              <h2 className="mt-5 font-display text-4xl font-bold md:text-6xl">
                দেশ, মানুষের ভাষায়
              </h2>
            </div>
            <p className="max-w-sm leading-7 text-white/65">
              টেকনাফ থেকে তেঁতুলিয়া—প্রতিটি মানুষের বাংলাদেশ আলাদা, অথচ
              অনুভূতিতে আমরা এক।
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {stories.map((story, index) => (
              <article
                key={story.name}
                className="relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[28px] border border-white/15 bg-white/7 p-7 backdrop-blur transition hover:bg-white/12 md:p-8"
              >
                <span
                  className={`grid size-12 place-items-center rounded-full ${story.color} font-display text-2xl`}
                >
                  &ldquo;
                </span>
                <blockquote className="font-display text-3xl font-bold leading-[1.32]">
                  {story.quote}
                </blockquote>
                <div className="flex items-center justify-between border-t border-white/15 pt-5 text-sm">
                  <span className="font-bold">{story.name}</span>
                  <span className="text-white/55">
                    ০{index + 1} · {story.place}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="participate"
        className="relative px-5 py-20 md:px-8 md:py-28"
      >
        <div className="absolute -left-24 top-28 size-64 rounded-full bg-[#cf332d]/8 blur-3xl" />
        <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="section-tag">এবার আপনার পালা</span>
            <h2 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-[-.04em] md:text-6xl">
              আপনার গল্পটি জমা দিন
            </h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-[#5a6862]">
              শুরুতে তিনটি তথ্য দিন। এরপর ভিডিও আপলোডের নির্দেশনা আপনার মোবাইলে
              পাঠিয়ে দেওয়া হবে।
            </p>
            <div className="mt-10 border-l-2 border-[#cf332d] pl-5">
              <p className="font-bold">জমা দেওয়ার শেষ সময়</p>
              <p className="mt-1 text-2xl font-bold text-[#0d5439]">
                ২৪ ডিসেম্বর, রাত ১১:৫৯
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-[32px] bg-[#cf332d]" />
            <div className="absolute -bottom-6 -right-6 h-full w-full rounded-[32px] bg-[#0d5439]/30" />
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
              className="relative rounded-[32px] border border-[#143d2d]/15 bg-[#fffdf8] p-6 shadow-[0_30px_90px_rgba(18,59,43,.13)] md:p-10"
            >
              {submitted ? (
                <div className="grid min-h-[500px] place-items-center text-center">
                  <div>
                    <span className="mx-auto grid size-20 place-items-center rounded-full bg-[#0d5439] text-4xl text-white">
                      ✓
                    </span>
                    <h3 className="mt-7 font-display text-4xl font-bold">
                      ধন্যবাদ!
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm leading-7 text-[#627068]">
                      আপনার তথ্য আমরা পেয়েছি। ভিডিও পাঠানোর পরবর্তী ধাপটি খুব
                      শিগগিরই জানানো হবে।
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-7 font-bold text-[#cf332d] underline underline-offset-4"
                    >
                      আরেকটি গল্প পাঠান
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-8 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-[#0d5439] font-bold text-white">
                      ১
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold">
                        আপনার পরিচয়
                      </h3>
                      <p className="text-sm text-[#768179]">
                        তিনটি তথ্য দিন, সময় লাগবে এক মিনিট
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-6">
                    <label className="field-label">
                      নাম
                      <input
                        required
                        type="text"
                        placeholder="আপনার পুরো নাম"
                        className="field"
                      />
                    </label>
                    <div className="grid gap-6 md:grid-cols-2">
                      <label className="field-label">
                        জেলা
                        <select required className="field">
                          {districts.map((district) => (
                            <option
                              key={district}
                              value={district === districts[0] ? "" : district}
                            >
                              {district}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="field-label">
                        মোবাইল নম্বর
                        <input
                          required
                          type="tel"
                          pattern="01[3-9][0-9]{8}"
                          placeholder="01XXXXXXXXX"
                          className="field"
                        />
                      </label>
                    </div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#66736c]">
                      <input
                        required
                        type="checkbox"
                        className="mt-1 size-4 accent-[#0d5439]"
                      />
                      <span>
                        আমার বয়স ১৮ বছরের কম নয় এবং আমার ভিডিও প্রচারের অনুমতি
                        দিচ্ছি।
                      </span>
                    </label>
                    <button className="group mt-2 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#111b16] px-6 py-4 font-bold text-white transition hover:bg-[#0d5439]">
                      পরের ধাপে যান{" "}
                      <span className="transition-transform group-hover:translate-x-1">
                        <ArrowIcon />
                      </span>
                    </button>
                  </div>
                  <div
                    id="rules"
                    className="mt-7 border-t border-[#123b2b]/10 pt-5"
                  >
                    <button
                      type="button"
                      onClick={() => setRulesOpen(!rulesOpen)}
                      className="flex w-full items-center justify-between text-left font-bold"
                    >
                      নিয়ম ও শর্তাবলি
                      <span
                        className={`text-xl transition-transform ${rulesOpen ? "rotate-45" : ""}`}
                      >
                        +
                      </span>
                    </button>
                    {rulesOpen && (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#66736c]">
                        <li>ভিডিওটি সর্বোচ্চ ২ মিনিট এবং স্পষ্ট হতে হবে।</li>
                        <li>নিজের ধারণ করা মৌলিক ভিডিও জমা দিতে হবে।</li>
                        <li>
                          নির্বাচিত ভিডিও প্রচারের আগে আপনার সঙ্গে যোগাযোগ করা
                          হবে।
                        </li>
                      </ul>
                    )}
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#123b2b]/12 bg-[#efe9dc] px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-[#0d5439] text-lg font-bold text-white">
              ব
            </span>
            <div>
              <p className="font-display text-lg font-bold">সবার বাংলাদেশ</p>
              <p className="text-xs text-[#66736c]">
                এক দেশ · কোটি গল্প · এক পরিচয়
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold text-[#506159]">
            <a href="#about">আমাদের গল্প</a>
            <a href="#rules">নিয়মাবলি</a>
            <a href="mailto:hello@shobarbangladesh.com">যোগাযোগ</a>
          </div>
          <p className="text-xs text-[#79837e]">© ২০২৫ সবার বাংলাদেশ</p>
        </div>
      </footer>

      {videoOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[#07130e]/88 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="সবার বাংলাদেশের জন্য বিশেষ বার্তা"
          onClick={(event) => {
            if (event.target === event.currentTarget) setVideoOpen(false);
          }}
        >
          <button
            onClick={() => setVideoOpen(false)}
            className="absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full border border-white/15 bg-[#07130e]/70 text-3xl text-white shadow-lg backdrop-blur transition hover:rotate-90 hover:bg-[#cf332d] md:right-7 md:top-7"
            aria-label="ভিডিও বন্ধ করুন"
          >
            ×
          </button>
          <div className="video-popup-enter w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/15 bg-[#f7f3e9] shadow-[0_35px_100px_rgba(0,0,0,.55)]">
            <iframe
              className="aspect-video w-full bg-black"
              src="https://www.youtube.com/embed/4Ym8Q9Atsf0?si=u9d7FPbmURvv0O8S&autoplay=1&mute=1&rel=0"
              title="সবার বাংলাদেশের জন্য বিশেষ বার্তা"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <div className="flex items-center justify-between gap-4 p-5 md:px-7">
              <div>
                <p className="font-display text-xl font-bold text-[#123b2b]">
                  সবার বাংলাদেশের জন্য বিশেষ বার্তা
                </p>
                <p className="mt-1 text-sm text-[#66736c]">
                  এক দেশ · কোটি গল্প · এক পরিচয়
                </p>
              </div>
              <button
                onClick={() => setVideoOpen(false)}
                className="shrink-0 rounded-full bg-[#0d5439] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#cf332d]"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
