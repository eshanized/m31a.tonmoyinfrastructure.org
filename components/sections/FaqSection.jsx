import { Plus } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/fx/Reveal';
import { faqs } from '@/lib/faq';

export default function FaqSection() {
  return (
    <section id="faq" className="w-full border-b border-border bg-background" aria-label="Frequently asked questions about M31A">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <SectionHeading
          index="12"
          label="faq / answers"
          title="M31A questions, answered"
          description="The short version: what M31A is, how to install it, which providers it speaks to, and how it keeps autonomous edits reviewable."
        />

        <div className="mt-8 grid grid-cols-1 gap-3 md:mt-10 lg:grid-cols-2">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 40}>
              <details className="faq-item group">
                <summary className="faq-summary">
                  <span className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="font-mono text-[11px] tabular-nums text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[15px] font-medium text-foreground">{faq.question}</span>
                  </span>
                  <Plus className="faq-icon h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 pl-[3.25rem] text-sm leading-relaxed text-foreground-muted">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
