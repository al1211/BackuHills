import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Sun,
  Brush,
  ShieldCheck,
  Package,
  Sparkles,
} from "lucide-react";

const careSteps = [
  {
    number: "01",
    icon: Brush,
    title: "Clean Gently",
    description:
      "Use a soft, dry or slightly damp cloth to remove dust and surface dirt. Avoid harsh soaps, detergents and abrasive materials.",
  },
  {
    number: "02",
    icon: Droplets,
    title: "Condition Regularly",
    description:
      "Apply a small amount of leather conditioner occasionally to help maintain softness and prevent the leather from drying out.",
  },
  {
    number: "03",
    icon: Sun,
    title: "Avoid Direct Sunlight",
    description:
      "Keep your leather products away from prolonged direct sunlight and excessive heat to help prevent fading, drying and cracking.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Protect from Water",
    description:
      "Avoid soaking leather in water. If it gets wet, gently wipe away excess moisture and allow it to air dry naturally.",
  },
  {
    number: "05",
    icon: Package,
    title: "Store Properly",
    description:
      "Store leather products in a cool, dry and ventilated place. Use a breathable dust bag and avoid plastic covers.",
  },
  {
    number: "06",
    icon: Sparkles,
    title: "Handle with Care",
    description:
      "Avoid overloading bags, dragging products on rough surfaces or exposing leather to chemicals, perfumes and alcohol-based products.",
  },
];

const productTips = [
  {
    title: "Leather Bags",
    description:
      "Keep your bag in its natural shape when not in use. Fill it with soft tissue paper and store it in a breathable dust bag.",
  },
  {
    title: "Leather Belts",
    description:
      "Hang your belts vertically or roll them loosely. Avoid sharp bends and prolonged exposure to moisture.",
  },
  {
    title: "Travel & Utility",
    description:
      "Clean after travel using a soft cloth. Allow the product to dry completely before storing it.",
  },
  {
    title: "Western Collection",
    description:
      "Use a suitable leather conditioner and a soft brush to maintain the natural texture and appearance.",
  },
];

export default function ProductCarePage() {
  return (
    <main className="min-h-screen bg-[#0d0d0f] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#2a2a2d] px-5 py-24 text-center sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,124,0.10),transparent_60%)]" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#c9a87c]">
            Backum Hills · Leather Care
          </p>

          <h1 className="font-serif text-4xl font-light leading-tight sm:text-6xl">
            Care for Your Leather.
            <br />
            <span className="italic text-[#c9a87c]">
              Keep Its Character.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#a1a1aa] sm:text-base">
            Quality leather deserves thoughtful care. Follow our simple
            guidelines to maintain its natural beauty, texture and character
            for years to come.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a87c]">
              Made to Last
            </p>

            <h2 className="font-serif text-3xl font-light leading-snug sm:text-5xl">
              Leather gets better
              <br />
              <span className="italic text-[#c9a87c]">with time.</span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-[#a1a1aa]">
              Natural leather is a living material that develops its own
              character through everyday use. Small variations in texture,
              colour and grain are part of its individuality.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-8 text-[#a1a1aa]">
              With a little attention and regular care, your Backum Hills
              leather pieces can remain a part of your everyday journey for
              years.
            </p>
          </div>

          <div className="flex min-h-[300px] items-center justify-center border border-[#2a2a2d] bg-[#171719] p-10 sm:min-h-[400px]">
            <div className="text-center">
              <span className="font-serif text-7xl font-light text-[#c9a87c]">
                BH
              </span>
              <div className="mx-auto mt-5 h-px w-16 bg-[#c9a87c]" />
              <p className="mt-5 text-[10px] uppercase tracking-[0.35em] text-[#a1a1aa]">
                Crafted with Character
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Care Steps */}
      <section className="border-y border-[#2a2a2d] bg-[#111113] px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a87c]">
              The Essentials
            </p>

            <h2 className="font-serif text-3xl font-light sm:text-5xl">
              Simple Steps. Better Care.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#a1a1aa]">
              A few simple habits can help preserve the look and feel of your
              leather products.
            </p>
          </div>

          <div className="grid gap-px border border-[#2a2a2d] bg-[#2a2a2d] sm:grid-cols-2 lg:grid-cols-3">
            {careSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="bg-[#111113] p-7 transition-colors hover:bg-[#171719] sm:p-9"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <Icon size={25} strokeWidth={1.2} className="text-[#c9a87c]" />
                    <span className="font-serif text-sm text-[#71717a]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-light">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#a1a1aa]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Specific Care */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="mb-12">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a87c]">
            Care by Collection
          </p>

          <h2 className="font-serif text-3xl font-light sm:text-5xl">
            Every Piece Needs Its Own Care.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {productTips.map((item, index) => (
            <div
              key={item.title}
              className="border border-[#2a2a2d] bg-[#171719] p-7 sm:p-9"
            >
              <span className="text-xs tracking-[0.2em] text-[#c9a87c]">
                0{index + 1}
              </span>

              <h3 className="mt-5 font-serif text-2xl font-light">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#a1a1aa]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Important Note */}
      <section className="border-y border-[#2a2a2d] bg-[#171719] px-5 py-16 text-center sm:px-8">
        <div className="mx-auto max-w-2xl">
          <ShieldCheck
            size={32}
            strokeWidth={1.2}
            className="mx-auto text-[#c9a87c]"
          />

          <h2 className="mt-6 font-serif text-3xl font-light">
            A Little Care Goes a Long Way.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#a1a1aa]">
            Always test cleaning and conditioning products on a small,
            hidden area first. Different leather finishes may require
            different care methods. When in doubt, consult a professional
            leather care specialist.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 text-center sm:py-24">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a87c]">
          Backum Hills
        </p>

        <h2 className="mt-5 font-serif text-3xl font-light sm:text-5xl">
          Discover Your Next Favourite.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#a1a1aa]">
          Explore thoughtfully crafted leather essentials made for everyday
          living.
        </p>

        <Link
          href="/store"
          className="mt-9 inline-flex items-center gap-3 border border-[#c9a87c] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c9a87c] transition-colors hover:bg-[#c9a87c] hover:text-black"
        >
          Explore Collection
          <ArrowRight size={15} />
        </Link>
      </section>
    </main>
  );
}