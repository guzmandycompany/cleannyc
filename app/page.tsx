import QuoteForm from "@/components/QuoteForm";

export const metadata = {
  title: "Guzmandy Cleaning & Property LLC | Woodwork & Cleaning in NYC",
  description:
    "Custom closets, wood furniture and apartment cleaning in New York City. Fast quotes.",
};

const PHONE = "9296762553";
const EMAIL = "guzmandycompany@gmail.com";

export default function Home() {
  return (
    <main className="bg-[#F1F1F1] text-[#1D446C]">
      {/* Hero */}
      <section className="bg-[#1D446C] px-5 py-14 text-center text-[#F1F1F1]">
        <p className="text-sm uppercase tracking-widest opacity-80">New York City</p>
        <h1 className="mx-auto mt-3 max-w-xl text-3xl font-bold sm:text-4xl">
          Guzmandy Cleaning &amp; Property LLC
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg opacity-90">
          Custom wood closets and furniture, plus professional apartment cleaning.
          Get a quote fast.
        </p>
        <a
          href="#quote"
          className="mt-8 inline-block rounded bg-[#F1F1F1] px-8 py-3 font-semibold text-[#1D446C]"
        >
          Request a quote
        </a>
        <p className="mt-4 text-sm">
          or call{" "}
          <a href={`tel:+1${PHONE}`} className="underline">(929) 676-2553</a>
        </p>
      </section>

      {/* Services */}
      <section className="mx-auto grid max-w-3xl gap-4 px-5 py-12 sm:grid-cols-2">
        <div className="rounded-lg border border-[#1D446C]/20 bg-white p-6">
          <h2 className="text-xl font-bold">Custom woodwork</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Built-in closets</li>
            <li>Shelves and storage</li>
            <li>Wood furniture made to measure</li>
          </ul>
        </div>
        <div className="rounded-lg border border-[#1D446C]/20 bg-white p-6">
          <h2 className="text-xl font-bold">Apartment cleaning</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>Deep cleaning</li>
            <li>Move-in / move-out</li>
            <li>Post-construction cleanup</li>
          </ul>
        </div>
      </section>

      {/* Gallery placeholder */}
      <section className="mx-auto max-w-3xl px-5 pb-12">
        <h2 className="text-2xl font-bold">Our work</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="flex aspect-square items-center justify-center rounded-lg bg-[#1D446C]/10 text-sm"
            >
              Photo {n}
            </div>
          ))}
        </div>
      </section>

      {/* Quote form */}
      <section id="quote" className="bg-[#1D446C] px-5 py-12">
        <div className="mx-auto max-w-md">
          <h2 className="mb-4 text-center text-2xl font-bold text-[#F1F1F1]">
            Get your free quote
          </h2>
          <QuoteForm />
        </div>
      </section>

      {/* Contact */}
      <footer className="px-5 py-10 text-center">
        <p className="font-semibold">Guzmandy Cleaning &amp; Property LLC</p>
        <p className="mt-2">
          <a href={`tel:+1${PHONE}`} className="underline">(929) 676-2553</a>
        </p>
        <p>
          <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>
        </p>
        <p className="mt-2 text-sm opacity-70">Serving New York City</p>
      </footer>
    </main>
  );
}