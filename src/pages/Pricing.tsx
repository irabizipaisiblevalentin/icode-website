import { CreditCard, MonitorSmartphone, UserRound } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../components/animations/Reveal";
import { PricingCard } from "../components/pricing/PricingCard";
import { useDocumentTitle } from "../lib/route";

const STEPS = [
  {
    icon: UserRound,
    title: "Create your account",
    body: "Sign up inside iCode Desktop with your name, email, phone and password. A username is optional.",
  },
  {
    icon: CreditCard,
    title: "Pick a plan",
    body: "Choose the free 3-week trial, 500 RWF per week, or 2,000 RWF per month — all from inside the app.",
  },
  {
    icon: MonitorSmartphone,
    title: "Pay and get activated",
    body: "Confirm MTN MoMo on your phone or complete NardoPay hosted checkout. iCode unlocks automatically and follows your account.",
  },
];

export function Pricing() {
  useDocumentTitle("Pricing — iCode AI");

  return (
    <>
      <header className="relative pt-[8rem] sm:pt-[10rem]">
        <div className="shell text-center">
          <Reveal variant="fade">
            <span className="eyebrow inline-flex items-center gap-2">
              <span className="inline-block size-1.5 rounded-full bg-accent-400" aria-hidden />
              Pricing & access
            </span>
          </Reveal>
          <Reveal variant="rise" delay={0.05}>
            <h1 className="mt-4 text-[clamp(2.2rem,5.5vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-gradient">
              Three plans. One account. Every device.
            </h1>
          </Reveal>
          <Reveal variant="rise" delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-dim sm:text-base">
              New accounts can choose a free 3-week trial or a paid plan inside iCode
              Desktop. This website explains the options — activation happens in the app.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="shell mt-12 sm:mt-16">
        <div className="mx-auto max-w-md">
          <Reveal variant="scale">
            <PricingCard />
          </Reveal>
        </div>
      </section>

      <section className="shell pb-28 pt-16 sm:pt-20">
        <Reveal variant="rise">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-fg">
            How access works
          </h2>
        </Reveal>
        <Stagger className="mt-10 grid gap-5 md:grid-cols-3" amount={0.3}>
          {STEPS.map((step) => (
            <StaggerItem key={step.title}>
              <div className="glass flex h-full flex-col gap-4 rounded-2xl p-6 transition-colors hover:border-accent-500/30">
                <span className="grid size-11 place-items-center rounded-xl border border-accent-500/25 bg-accent-500/10 text-accent-400">
                  <step.icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-[16px] font-semibold tracking-tight text-fg">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-dim">{step.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal variant="fade" className="mx-auto mt-10 max-w-xl text-center text-sm leading-relaxed text-faint">
          The iCode AI website provides information only. It does not process payments,
          verify payment status, collect card details, or activate installations.
        </Reveal>
      </section>
    </>
  );
}
