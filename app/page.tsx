import Link from "next/link";
import { ArrowRight, Clock, MapPin, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Link href="/" className="font-heading text-lg font-semibold tracking-tight">
            Ember &amp; Oak
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground sm:flex">
            <Link href="#menu" className="transition-colors hover:text-foreground">
              Menu
            </Link>
            <Link href="#hours" className="transition-colors hover:text-foreground">
              Hours
            </Link>
            <Link href="#visit" className="transition-colors hover:text-foreground">
              Visit
            </Link>
          </nav>
          <Button render={<Link href="#reserve" />} nativeButton={false} size="sm">
            Reserve a table
          </Button>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="relative overflow-hidden border-b border-border/60">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,var(--color-primary)/0.12,transparent)]"
          />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-24 sm:py-32">
            <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase">
              Seasonal kitchen · Downtown
            </p>
            <h1 className="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Wood-fired flavors, shared at the table.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              A neighborhood restaurant built around open-hearth cooking, local
              produce, and a wine list picked for the menu—not the other way
              around.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button render={<Link href="#menu" />} nativeButton={false} size="lg">
                View tonight&apos;s menu
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                render={<Link href="#reserve" />}
                nativeButton={false}
                variant="outline"
                size="lg"
              >
                Book for dinner
              </Button>
            </div>
          </div>
        </section>

        <section
          id="menu"
          className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 sm:grid-cols-3"
        >
          {[
            {
              icon: UtensilsCrossed,
              title: "Chef's tasting",
              body: "Five courses from the hearth—updated weekly with what's ripe and in season.",
            },
            {
              icon: Clock,
              title: "Open late",
              body: "Kitchen until 11pm Thu–Sat. Bar snacks and small plates all evening.",
            },
            {
              icon: MapPin,
              title: "Walk-ins welcome",
              body: "Twelve seats at the bar. Reservations recommended Fri & Sat.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="flex flex-col gap-3 rounded-xl border border-border/60 bg-card p-6"
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-foreground">
                <Icon className="size-5" aria-hidden />
              </div>
              <h2 className="font-heading text-lg font-semibold">{title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </article>
          ))}
        </section>

        <section id="hours" className="border-t border-border/60 bg-muted/40">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-16 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Hours
              </h2>
              <p className="mt-2 text-muted-foreground">
                Tue–Sun · Closed Monday
              </p>
            </div>
            <dl className="grid gap-2 text-sm sm:text-right">
              <div className="flex justify-between gap-8 sm:justify-end">
                <dt className="text-muted-foreground">Lunch</dt>
                <dd>11:30 – 2:30</dd>
              </div>
              <div className="flex justify-between gap-8 sm:justify-end">
                <dt className="text-muted-foreground">Dinner</dt>
                <dd>5:00 – 10:00</dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="visit" className="border-t border-border/60">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-16">
            <h2 className="font-heading text-2xl font-semibold tracking-tight">
              Find us
            </h2>
            <p className="text-muted-foreground">
              142 Harbor Lane · (555) 012-8842
            </p>
          </div>
        </section>

        <section
          id="reserve"
          className="border-t border-border/60 bg-primary text-primary-foreground"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                Save your seat
              </h2>
              <p className="mt-2 max-w-md text-primary-foreground/80">
                Parties of 2–8. Tell us about dietary needs when you book—we&apos;ll
                have the kitchen ready.
              </p>
            </div>
            <Button
              render={<Link href="mailto:hello@emberandoak.example" />}
              nativeButton={false}
              variant="secondary"
              size="lg"
            >
              Email reservations
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Ember &amp; Oak</p>
      </footer>
    </div>
  );
}
