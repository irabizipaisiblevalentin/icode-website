import { Check, CircleDot, Info, MonitorSmartphone, ShieldCheck } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../animations/Reveal";
import { PLANS } from "../../lib/data";

export function TrialAccess() {
  return (
    <section id="trial" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Account activation"
              title="One account, every device"
              description={
                <>
                  New users can choose a <span className="font-semibold text-accent-400">free 3-week trial</span>{" "}
                  inside iCode Desktop. Paid plans unlock the same way.
                </>
              }
            />

            <div className="space-y-4">
              <div className="glass flex items-start gap-4 rounded-xl p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-accent-500/30 bg-accent-500/10 text-accent-400">
                  <ShieldCheck className="size-4.5" aria-hidden />
                </span>
                <p className="text-sm leading-relaxed text-dim">
                  Sign up and sign in inside the desktop app. The website never issues
                  passcodes, collects card details, or activates an installation.
                </p>
              </div>
              <div className="glass flex items-start gap-4 rounded-xl p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-accent-500/30 bg-accent-500/10 text-accent-400">
                  <Info className="size-4.5" aria-hidden />
                </span>
                <p className="text-sm leading-relaxed text-dim">
                  Your entitlement follows your account. Sign in on another machine and
                  iCode activates there too — each device is registered to your account.
                </p>
              </div>
            </div>
          </div>

          <Reveal variant="scale">
            <div className="relative">
              <div
                className="absolute inset-0 -z-10 rounded-3xl opacity-70 blur-3xl"
                style={{
                  background:
                    "radial-gradient(60% 60% at 50% 30%, rgba(61,216,186,0.16), transparent 70%)",
                }}
                aria-hidden
              />
              <div className="glass-strong soft-shadow rounded-2xl p-7 sm:p-9">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-faint">
                  <CircleDot className="size-3.5 text-accent-400" aria-hidden />
                  iCode Desktop — ACCOUNT
                </p>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-fg">
                  Choose how you want to use iCode
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">
                  Plans are selected after you create your account in the app.
                </p>

                <div className="mt-7 flex flex-col gap-2">
                  {PLANS.map((plan) => (
                    <div
                      key={plan.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-edge bg-white/[0.03] px-4 py-3"
                    >
                      <span className="flex items-center gap-2 text-sm text-fg">
                        <Check className="size-4 text-accent-400" aria-hidden />
                        {plan.name}
                      </span>
                      <span className="font-mono text-xs text-dim">
                        {plan.price} · {plan.period}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled
                    className="inline-flex h-11 cursor-not-allowed items-center justify-center rounded-xl bg-white/[0.06] px-7 text-sm font-semibold text-faint"
                  >
                    Continue in the app
                  </button>
                  <p className="max-w-[11rem] text-xs leading-relaxed text-faint">
                    <MonitorSmartphone className="mr-1 inline size-3.5 align-[-2px] text-accent-400/80" aria-hidden />
                    Activation happens in iCode Desktop.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
