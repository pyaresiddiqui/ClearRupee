import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-offwhite">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-80" />
      <div className="container-px relative text-center">
        <p className="font-display text-8xl font-bold text-gradient-emerald">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-charcoal sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you’re looking for doesn’t exist or may have moved. Let’s get
          you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg" withArrow>
            Back to Home
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
