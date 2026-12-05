import type { ReactNode } from "react";
import { Info } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { company } from "@/lib/site";

export type PolicySection = {
  heading: string;
  body: ReactNode;
};

export default function PolicyLayout({
  title,
  crumb,
  intro,
  lastUpdated,
  sections,
}: {
  title: string;
  crumb: string;
  intro: string;
  lastUpdated: string;
  sections: PolicySection[];
}) {
  return (
    <>
      <PageHeader crumb={crumb} eyebrow="Legal" title={title} description={intro} />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-px">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-muted">Last updated: {lastUpdated}</p>

            <div className="mt-10 space-y-10">
              {sections.map((section, i) => (
                <div key={i}>
                  <h2 className="font-display text-xl font-bold text-charcoal">
                    {i + 1}. {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted [&_a]:font-semibold [&_a]:text-emerald-700 [&_li]:ml-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                    {section.body}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-softgrey bg-offwhite p-5">
              <h3 className="font-display text-base font-bold text-charcoal">
                Contact for this policy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                For any questions about this policy, please contact{" "}
                <a href={company.emailHref} className="font-semibold text-emerald-700">
                  {company.email}
                </a>{" "}
                or call{" "}
                <a href={company.phoneHref} className="font-semibold text-emerald-700">
                  {company.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-lime-300 bg-lime-50 p-4 text-xs leading-relaxed text-emerald-800">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <p>
                This policy is provided as a general template and should be
                reviewed and adapted with appropriate legal advice before
                publication to ensure it accurately reflects {company.name}&apos;s
                actual practices and obligations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
