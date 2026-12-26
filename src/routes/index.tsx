import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";
import { ListingRow } from "@/components/listing-row";
import { cities, counts, listings } from "@/data/directory";
import { guides } from "@/data/guides";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const tally = counts();
  const named = listings.filter((item) => item.kind === "doctor").slice(0, 4);
  const places = cities().filter((city) => city.continent !== "Online").slice(0, 8);

  return (
    <div className="space-y-16">
      <section className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-sm tracking-wide text-primary">Six continents · public records only</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-tight tracking-tight sm:text-6xl sm:leading-[1.02]">
            The doctor and the trainer, with a real phone number.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            Paworio is the website and the phone app for veterinary hospitals, specialist surgeons and
            trainers. Every address, credential and number is copied from a page they publish. No invented
            ratings. No “Dr. Smith.”
          </p>
          <form
            className="mt-7 flex max-w-lg flex-col gap-2 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              navigate({
                to: "/explore",
                search: { q, kind: "all", place: "all", species: "all", focus: "all" },
              });
            }}
          >
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Neurology, Bangkok, Susan Garrett…"
              className="h-12 flex-1 rounded-lg border border-line bg-surface px-4 text-base outline-none"
            />
            <button type="submit" className="h-12 rounded-lg bg-primary px-5 text-sm font-medium text-primary-fg">
              Search the directory
            </button>
          </form>
          <dl className="mt-8 grid grid-cols-3 gap-3 max-w-lg">
            <Stat value={String(tally.doctors)} label="Named doctors" />
            <Stat value={String(tally.hospitals)} label="Hospitals" />
            <Stat value={String(tally.trainers)} label="Trainers" />
          </dl>
        </div>
        <figure className="overflow-hidden rounded-lg border border-line bg-surface">
          <img src="/media/reception.jpg" alt="Clinic waiting room" className="aspect-[16/10] w-full object-cover" />
          <figcaption className="flex items-start gap-2 px-4 py-3 text-xs leading-relaxed text-muted">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0" />
            Paworio photograph. These animals are not patients of any listing.
          </figcaption>
        </figure>
      </section>
      <section>
        <div className="mb-2 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl tracking-tight">Named surgeons</h2>
          <Link to="/explore" search={{ q: "", kind: "doctor", place: "all", species: "all", focus: "all" }} className="text-sm text-primary">
            All doctors
          </Link>
        </div>
        <div>
          {named.map((item) => (
            <ListingRow key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-display text-3xl tracking-tight">{value}</dt>
      <dd className="text-xs text-muted">{label}</dd>
    </div>
  );
}