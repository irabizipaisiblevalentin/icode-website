import { Terminal, Rocket, CreditCard, ShieldCheck, Info, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "../components/animations/Reveal";
import { InstallCommand } from "../components/installation/InstallCommand";
import { useDocumentTitle } from "../lib/route";
import { INSTALL_COMMAND, LAUNCH_COMMAND } from "../lib/data";
import type { ReactNode } from "react";

type Section = {
  icon: typeof Terminal;
  id: string;
  title: string;
  body: ReactNode;
};

function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[12.5px] text-accent-400">
      {children}
    </code>
  );
}

const SECTIONS: Section[] = [
  {
    icon: Terminal,
    id: "quick-start",
    title: "Quick start",
    body: (
      <>
        <p>
          For the full account, plan and payment flow, download iCode Desktop v0.2.0 or
          later and sign up in the app. The terminal CLI below remains available for
          command-line use and needs Node.js (which includes npm).
        </p>
        <ol className="mt-4 flex flex-col gap-2">
          <li>1. Install Node.js and reopen your terminal.</li>
          <li>2. Run the install command below.</li>
          <li>3. Launch iCode AI with <Code>{LAUNCH_COMMAND}</Code>.</li>
        </ol>
        <div className="mt-4">
          <InstallCommand />
        </div>
        <p className="mt-4">
          Verify the installation at any time with{" "}
          <Code>icode --version</Code>.
        </p>
      </>
    ),
  },
  {
    icon: Rocket,
    id: "plans",
    title: "Plans",
    body: (
      <>
        <p>
          iCode Desktop v0.2.0 or later lets you choose a plan after you create your
          account. The free trial is <strong>3 weeks (21 days)</strong>, and it is selected
          inside the app — it is no longer granted automatically at signup.
        </p>
        <ul className="mt-4 flex flex-col gap-2">
          <li>• Free trial — 3 weeks, no card required.</li>
          <li>• Weekly — 500 RWF for 7 days.</li>
          <li>• Monthly — 2,000 RWF for 30 days.</li>
        </ul>
        <p className="mt-4">
          Paid plans and the trial are activated by the same in-app account flow.
        </p>
      </>
    ),
  },
  {
    icon: ShieldCheck,
    id: "account",
    title: "Account & activation",
    body: (
      <>
        <p>
          Sign up inside iCode Desktop with your <strong>name, email, phone and password</strong>.
          A username is optional and there is no OTP step. Sign in with your email or
          username on any device.
        </p>
        <p className="mt-4">
          Your entitlement is account-wide. Each machine is registered to the account, so
          signing in on another device activates iCode there too. The website never
          issues passcodes or activates an installation.
        </p>
        <p className="mt-4 text-xs text-faint">
          Older terminal CLI installations may still show the legacy passcode gate; use
          iCode Desktop for the new account flow.
        </p>
      </>
    ),
  },
  {
    icon: CreditCard,
    id: "payments",
    title: "Payments",
    body: (
      <>
        <p>Payments are started from inside the desktop app:</p>
        <ul className="mt-4 flex flex-col gap-2">
          <li>• MTN MoMo — enter your phone number, then confirm the PIN on your phone.</li>
          <li>• Card/bank — redirected to NardoPay hosted checkout; no card details are collected by iCode.</li>
        </ul>
        <p className="mt-4">
          iCode polls the payment status and activates your account automatically once the
          provider confirms. The iCode AI website does not process or verify payments.
        </p>
      </>
    ),
  },
  {
    icon: Info,
    id: "verification",
    title: "Verifying your installation",
    body: (
      <>
        <p>Run these commands in your terminal to confirm everything is ready:</p>
        <div className="mt-4 flex flex-col gap-1.5 rounded-xl border border-edge bg-[#0b0b10]/90 p-4 font-mono text-[13px]">
          <p className="text-dim">
            <span className="text-accent-400">$</span> node --version
          </p>
          <p className="text-faint">v20.18.0</p>
          <p className="text-dim">
            <span className="text-accent-400">$</span> npm --version
          </p>
          <p className="text-faint">10.8.2</p>
          <p className="text-dim">
            <span className="text-accent-400">$</span> icode --version
          </p>
          <p className="text-faint">1.1.2</p>
        </div>
        <p className="mt-4 font-mono text-[11px] text-faint">
          {INSTALL_COMMAND}
        </p>
      </>
    ),
  },
  {
    icon: HelpCircle,
    id: "troubleshooting",
    title: "Troubleshooting",
    body: (
      <>
        <p>
          <strong className="text-fg">npm is not recognized / command not found.</strong>{" "}
          Open a fresh terminal after installing Node.js so the new PATH is loaded, then
          check with <Code>npm --version</Code>.
        </p>
        <p className="mt-4">
          <strong className="text-fg">iCode Desktop opens the account gate.</strong>{" "}
          Sign up or sign in, choose a plan and complete payment in the app. Your
          entitlement will activate automatically. Older CLI installs may still request a
          legacy passcode.
        </p>
        <p className="mt-4">
          <strong className="text-fg">iCode AI uses English.</strong> The product interface
          is English-only by design.
        </p>
      </>
    ),
  },
];

export function Documentation() {
  useDocumentTitle("Documentation — iCode AI");

  return (
    <>
      <header className="relative pt-[8rem] sm:pt-[10rem]">
        <div className="shell text-center">
          <Reveal variant="fade">
            <span className="eyebrow inline-flex items-center gap-2">
              <span className="inline-block size-1.5 rounded-full bg-accent-400" aria-hidden />
              Documentation
            </span>
          </Reveal>
          <Reveal variant="rise" delay={0.05}>
            <h1 className="mt-4 text-[clamp(2.2rem,5.5vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-gradient">
              Install, use, and manage iCode AI
            </h1>
          </Reveal>
          <Reveal variant="rise" delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-dim sm:text-base">
              Install iCode AI, create your account, choose a plan and understand how
              in-app activation works.
            </p>
          </Reveal>
        </div>
      </header>

      <nav className="shell mt-12 sm:mt-16" aria-label="Document sections">
        <Reveal variant="rise">
          <div className="hidden justify-center gap-6 flex-wrap lg:flex">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-dim transition-colors hover:text-accent-400"
              >
                <s.icon className="size-3.5 text-accent-400/80" aria-hidden />
                {s.title}
              </a>
            ))}
          </div>
        </Reveal>
      </nav>

      <main className="shell my-14 flex max-w-3xl flex-col gap-10 sm:my-20">
        {SECTIONS.map((section, i) => (
          <Reveal key={section.id} variant="rise" delay={Math.min(i * 0.04, 0.2)}>
            <section id={section.id} className="scroll-mt-28 rounded-2xl border border-edge bg-panel/60 p-6 sm:p-8">
              <h2 className="flex items-center gap-3 text-xl font-semibold tracking-tight text-fg">
                <span className="grid size-9 place-items-center rounded-lg border border-accent-500/30 bg-accent-500/10 text-accent-400">
                  <section.icon className="size-4.5" aria-hidden />
                </span>
                {section.title}
              </h2>
              <div className="mt-4 text-sm leading-relaxed text-dim sm:text-[15px]">
                {section.body}
              </div>
            </section>
          </Reveal>
        ))}
      </main>

      <section className="shell pb-24 sm:pb-32" aria-labelledby="related-resources">
        <Reveal variant="rise">
          <h2 id="related-resources" className="text-xl font-semibold tracking-tight text-fg">
            Related resources
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-dim">
            Continue with the desktop download, account activation guide, or pricing.
            Source repositories for the iCode CLI and desktop app are available on GitHub.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link
              to="/installation"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-dim transition-colors hover:text-accent-400"
            >
              iCode CLI &amp; Desktop installation
            </Link>
            <Link
              to="/access"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-dim transition-colors hover:text-accent-400"
            >
              Account & activation
            </Link>
            <Link
              to="/pricing"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-dim transition-colors hover:text-accent-400"
            >
              Pricing &amp; continued access
            </Link>
            <a
              href="https://github.com/irabizipaisiblevalentin/icode-cli"
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-dim transition-colors hover:text-accent-400"
            >
              CLI source on GitHub
            </a>
            <a
              href="https://github.com/irabizipaisiblevalentin/icode"
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium text-dim transition-colors hover:text-accent-400"
            >
              Control server on GitHub
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}