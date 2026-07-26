import type { Metadata } from 'next';
import SectionHeading from '@/components/ui/SectionHeading';
import CTASection from '@/components/CTASection';
import { companyStory, missionVisionValues, leadership, teamGroups } from '@/lib/company-data';

export const metadata: Metadata = {
  title: 'About Us | Outpro.India',
  description: "Outpro.India's story, mission, values, leadership and team.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink text-paper">
        <div className="container-content py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest2 text-teal-soft mb-5">
            About Outpro.India · Founded {companyStory.founded}
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight max-w-2xl">
            {companyStory.headline}
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12">
          <SectionHeading eyebrow="Our story" title="Why we still work this way" />
          <div className="space-y-5 max-w-2xl">
            {companyStory.paragraphs.map((p, i) => (
              <p key={i} className="text-slate leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-teal-soft/40">
        <div className="container-content">
          <SectionHeading eyebrow="Mission & Vision" title="What we're here to do" />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-line bg-paper p-7">
              <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-3">Mission</p>
              <p className="font-display text-xl text-ink leading-snug">{missionVisionValues.mission}</p>
            </div>
            <div className="border border-line bg-paper p-7">
              <p className="font-mono text-xs uppercase tracking-widest2 text-teal mb-3">Vision</p>
              <p className="font-display text-xl text-ink leading-snug">{missionVisionValues.vision}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {missionVisionValues.values.map((v) => (
              <div key={v.title} className="border-l-2 border-teal pl-5 py-1">
                <p className="font-medium text-ink">{v.title}</p>
                <p className="text-sm text-slate mt-1.5 leading-relaxed">{v.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-content">
          <SectionHeading
            eyebrow="Leadership"
            title="The people who sign off on every audit"
            description="Delivery leads report to this team directly — there's no layer of account management in between."
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((person) => (
              <div key={person.name} className="border-t-2 border-teal pt-5">
                <p className="font-display text-lg text-ink font-medium">{person.name}</p>
                <p className="text-xs font-mono uppercase tracking-widest2 text-slate mt-1">{person.role}</p>
                <p className="text-sm text-slate mt-3 leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-ink text-paper">
        <div className="container-content">
          <SectionHeading eyebrow="The team" title="Four practices, one delivery culture" light />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamGroups.map((group) => (
              <div key={group.name} className="border border-paper/15 p-6">
                <p className="font-mono text-3xl text-teal-soft">{group.count}</p>
                <p className="mt-2 font-medium">{group.name}</p>
                <p className="mt-1 text-sm text-paper/70 leading-relaxed">{group.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to see how a specific engagement was staffed?"
        description="We can walk you through team structure and reporting lines for a comparable client before you sign anything."
      />
    </>
  );
}
