const STEPS = [
  {
    num: "01",
    title: "Select Your Style",
    description:
      "Preview Default, Frosted, Crystal, Brutal, or Vanguard live across real app layouts.",
  },
  {
    num: "02",
    title: "Connect Your AI or CLI",
    description:
      "Copy the tailored AI prompt or run pnpm dlx polycn init --style <style> in your repo.",
  },
  {
    num: "03",
    title: "Hot-Swap Anytime",
    description:
      "Run polycn switch <style> to transform every installed component with zero import changes.",
  },
]

export function StepsSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="max-w-md space-y-3">
        <h2 className="text-3xl font-semibold tracking-tight leading-tight text-foreground sm:text-4xl">
          Three Steps to
          <br />
          Any Aesthetic
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          We simplified polymorphic theming so you and your AI can focus on
          shipping product.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
        {STEPS.map((step) => (
          <div key={step.num} className="space-y-4">
            <div className="relative inline-block">
              <span className="select-none text-6xl font-semibold tracking-tighter text-foreground/10 sm:text-7xl">
                {step.num}
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-0 h-0.5 w-8 bg-foreground"
              />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-foreground sm:text-lg">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
