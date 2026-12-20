import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "What kinds of projects can I post?",
    a: "Challenges can cover Crypto/Web3, AI, or Robotics. For Web3 work, examples include EVM chains, Solana, and Move-based chains, with stacks such as Solidity, Rust, and Move. Describe the skills and deliverables your project needs in the brief.",
  },
  {
    q: "What should builders include in a submission?",
    a: "Share work that is relevant to the challenge, such as a repository, prototype, demo, or walkthrough. For Web3 projects, this may include deployed contracts or public repositories.",
  },
  {
    q: "Who owns the submitted work after hire?",
    a: "Ownership and confidentiality terms are set out in the agreement. Review those terms and confirm they cover the deliverables and materials involved before signing.",
  },
  {
    q: "How do milestone payments work?",
    a: "Milestone payment terms are set out in the contract. Review the funding, release, and dispute terms before you begin work.",
  },
  {
    q: "What does it cost?",
    a: "Posting and reviewing submissions are free. The platform fee is 15% on milestone releases. A separate one-time fee of 8.33% applies if a builder accepts a full-time offer. See the pricing section for details.",
  },
  {
    q: "What if no submission is good enough?",
    a: "You're never obligated to hire. If no submission meets the bar, you can close the challenge with no further commitment. Builders are told upfront that submission ≠ guaranteed payout.",
  },
  {
    q: "Can I continue working with a builder?",
    a: "You can discuss further work with a builder after reviewing their submission. The scope, duration, ownership, and payment terms should be agreed in the relevant contract.",
  },
];

export const FAQ = () => (
  <section id="faq" className="bg-[#f5f3ee] py-20 sm:py-28 md:py-32 border-t border-[#121110]/10">
    <div className="container">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
          <span className="inline-flex items-center rounded-full bg-[#c7b4ff] text-[#121110] px-3.5 py-1 pb-mono text-[10px] font-semibold uppercase tracking-[0.14em] mb-5">
            FAQ
          </span>
          <h2 className="pb-display-condensed text-[clamp(2.5rem,5.2vw,4.3rem)] text-[#121110]">
            Questions,{" "}
            <span className="text-[#d94306]">answered.</span>
          </h2>
          <p className="mt-6 text-[#433f3a] max-w-sm leading-relaxed">
            Answers for founders and builders working across Crypto/Web3, AI, and Robotics.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-8" delay={80}>
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="rounded-3xl bg-white border border-[#121110]/10 px-6 sm:px-7 overflow-hidden transition-colors data-[state=open]:border-[#121110]/30 data-[state=open]:shadow-[0_14px_34px_-18px_rgba(18,17,16,0.16)]"
              >
                <AccordionTrigger className="text-left text-lg sm:text-xl font-bold tracking-[-0.03em] text-[#121110] py-6 hover:no-underline hover:text-[#d94306] transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#433f3a] text-[15px] leading-relaxed pb-6 max-w-2xl">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </div>
  </section>
);
