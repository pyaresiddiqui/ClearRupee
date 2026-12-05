import type { Metadata } from "next";
import PolicyLayout from "@/components/legal/PolicyLayout";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms and conditions that govern your use of the ClearRupee website.",
};

export default function TermsPage() {
  return (
    <PolicyLayout
      crumb="Terms & Conditions"
      title="Terms & Conditions"
      lastUpdated="December 2026"
      intro={`These Terms & Conditions govern your use of the ${company.name} website. By using this website, you agree to these terms.`}
      sections={[
        {
          heading: "Use of This Website",
          body: (
            <p>
              You agree to use this website lawfully and not to misuse it, attempt
              to disrupt it, or access it in any way that could damage or impair its
              availability to others.
            </p>
          ),
        },
        {
          heading: "Information on This Website",
          body: (
            <p>
              The content on this website is provided for general information about{" "}
              {company.name} and its areas of focus. While we aim to keep information
              accurate and current, we do not warrant that it is complete or free of
              errors, and it may be updated at any time.
            </p>
          ),
        },
        {
          heading: "Services & Enquiries",
          body: (
            <p>
              Descriptions of solutions and products on this website indicate our
              areas of focus. The availability and specifics of any service are
              confirmed directly with you. Submitting an enquiry does not create any
              binding obligation until agreed in writing.
            </p>
          ),
        },
        {
          heading: "Intellectual Property",
          body: (
            <p>
              The {company.name} name, logo and website content are the property of{" "}
              {company.name} and are protected by applicable laws. You may not use
              them without prior written permission.
            </p>
          ),
        },
        {
          heading: "Third-Party Links",
          body: (
            <p>
              This website may reference third-party services or payment methods.
              We are not responsible for the content or practices of any third
              party, and references do not imply endorsement or partnership unless
              expressly stated.
            </p>
          ),
        },
        {
          heading: "Limitation of Liability",
          body: (
            <p>
              To the extent permitted by applicable law, {company.name} shall not be
              liable for any indirect or consequential loss arising from the use of
              this website.
            </p>
          ),
        },
        {
          heading: "Governing Law",
          body: (
            <p>
              These Terms are governed by the laws of India, and any disputes shall
              be subject to the jurisdiction of the competent courts in Uttar
              Pradesh, India.
            </p>
          ),
        },
        {
          heading: "Changes to These Terms",
          body: (
            <p>
              We may revise these Terms from time to time. Continued use of the
              website after changes are posted constitutes acceptance of the updated
              Terms.
            </p>
          ),
        },
      ]}
    />
  );
}
