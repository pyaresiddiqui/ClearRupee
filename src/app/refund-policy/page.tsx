import type { Metadata } from "next";
import PolicyLayout from "@/components/legal/PolicyLayout";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "ClearRupee's approach to refunds and cancellations for its services.",
};

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      crumb="Refund & Cancellation"
      title="Refund & Cancellation Policy"
      lastUpdated="December 2026"
      intro={`This policy explains how ${company.name} approaches refunds and cancellations for its services. Specific terms for any engagement are confirmed in writing before services begin.`}
      sections={[
        {
          heading: "Scope",
          body: (
            <p>
              This policy applies to services provided directly by {company.name}.
              Where a specific agreement has been signed for a service, the terms of
              that agreement will take precedence over this general policy.
            </p>
          ),
        },
        {
          heading: "Cancellations",
          body: (
            <p>
              If you wish to cancel a service or request, please contact us as early
              as possible using the details below. We will review each cancellation
              request on a case-by-case basis and in line with any agreement in
              place.
            </p>
          ),
        },
        {
          heading: "Refunds",
          body: (
            <>
              <p>
                Any refund eligibility depends on the nature of the service and the
                terms agreed with you. Where a refund is applicable:
              </p>
              <ul>
                <li>Refund requests should be raised through our official contact channels.</li>
                <li>We will review the request and respond within a reasonable timeframe.</li>
                <li>
                  Approved refunds are processed to the original payment method where
                  possible.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: "Transaction Disputes",
          body: (
            <p>
              For any dispute relating to a payment or transaction, please contact
              us promptly with the relevant details so we can assist and guide you on
              the appropriate next steps.
            </p>
          ),
        },
        {
          heading: "How to Reach Us",
          body: (
            <p>
              To raise a cancellation or refund request, email{" "}
              <a href={company.emailHref}>{company.email}</a> or call{" "}
              <a href={company.phoneHref}>{company.phoneDisplay}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
