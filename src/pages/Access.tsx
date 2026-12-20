import { ArrowRight, CheckCircle2, Download, MonitorSmartphone, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, Stagger, StaggerItem } from "../components/animations/Reveal";
import { useDocumentTitle } from "../lib/route";
import { PLANS } from "../lib/data";

export function Access() {
  useDocumentTitle("Activate iCode AI — in the desktop app");

  return (
    <>
      <header className="relative pt-[8rem] sm:pt-[10rem]">
        <div className="shell text-center">
          <Reveal variant="fade">
            <span className="eyebrow inline-flex items-center gap-2">
              <Sparkles className="size-3.5" aria-hidden />
              Activation moved
            </span>
          </Reveal>
          <Reveal variant="rise" delay={0.05}>
            <h1 className="mt-4 text-[clamp(2.2rem,5.5vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-gradient">
              Sign up, choose a plan and activate iCode inside the app
            </h1>
          </Reveal>
          <Reveal variant="rise" delay={0.1}>
            <p className="mx-auto mt-6 max-w-2xl text-balance text-[15px] leading-7 text-dim sm:text-base">
              iCode Desktop v0.2.1 or later includes in-app accounts, plans and payments.
              The old passcode, bank transfer and Google Form activation flow is no longer
              the primary path — create your account in the app and iCode activates
              automatically when payment is confirmed.
            </p>
          </Reveal>
          <Reveal variant="rise" delay={0.15}>
            <Link
              to="/installation#download"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 text-sm font-semibold text-black transition-all hover:bg-accent-400"
            >
              <Download className="size-4" aria-hidden />
              Download iCode Desktop
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </header>

      <section className="shell pb-24 pt-16 sm:pt-20">
        <Stagger className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {PLANS.map((plan) => (
            <StaggerItem key={plan.id}>
              <div className="h-full rounded-2xl border border-edge bg-white/[0.03] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-400">
                  {plan.name}
                </p>
                <p className="mt-3 text-3xl font-semibold text-fg">{plan.price}</p>
                <p className="mt-2 text-sm text-dim">
                  {plan.period} · {plan.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal variant="rise" delay={0.1}>
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-edge bg-white/[0.03] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-fg">How activation works now</h2>
            <ol className="mt-5 space-y-4 text-sm leading-7 text-dim">
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1.5 size-4 shrink-0 text-accent-400" aria-hidden />
                <span>
                  Sign up once with your name, email, phone and password, then sign in on
                  any device. Username is optional and there is no OTP step.
                </span>
              </li>
              <li className="flex gap-3">
                <MonitorSmartphone className="mt-1.5 size-4 shrink-0 text-accent-400" aria-hidden />
                <span>
                  Choose your plan inside the desktop app. Your account works across
                  devices and each machine is registered to it.
                </span>
              </li>
              <li className="flex gap-3">
                <ShieldCheck className="mt-1.5 size-4 shrink-0 text-accent-400" aria-hidden />
                <span>
                  Pay with MTN MoMo by confirming the PIN on your phone, or use NardoPay
                  hosted checkout for card/bank. iCode activates automatically.
                </span>
              </li>
            </ol>
            <p className="mt-6 text-xs leading-relaxed text-faint">
              The website does not activate installations or handle raw card details.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
