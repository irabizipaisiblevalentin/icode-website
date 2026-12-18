import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../animations/Reveal";
import { PricingCard } from "../pricing/PricingCard";

export function PricingSection() {
  return (
    <section id="pricing" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Pricing & access"
          title="Simple plans, activated in the app"
          description="Choose a free 3-week trial, 500 RWF per week, or 2,000 RWF per month — all from inside iCode Desktop."
        />

        <div className="mx-auto max-w-md">
          <PricingCard />
        </div>

        <Reveal
          variant="fade"
          className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-faint"
        >
          Sign up once with your name, email, phone and password. Pay with MTN MoMo or
          NardoPay hosted checkout, and iCode activates automatically. Your entitlement
          is tied to your account, not to one machine.
        </Reveal>
      </div>
    </section>
  );
}
