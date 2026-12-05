import type { Metadata } from "next";
import PolicyLayout from "@/components/legal/PolicyLayout";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ClearRupee collects, uses and protects the information you share with us.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      crumb="Privacy Policy"
      title="Privacy Policy"
      lastUpdated="December 2026"
      intro={`This Privacy Policy explains how ${company.name} handles the information you share with us through this website and our enquiry channels.`}
      sections={[
        {
          heading: "Information We Collect",
          body: (
            <>
              <p>
                We may collect information you provide directly to us, such as when
                you submit an enquiry form or contact us. This can include:
              </p>
              <ul>
                <li>Your name and business name</li>
                <li>Your email address and phone number</li>
                <li>The service you are interested in and your message</li>
              </ul>
              <p>
                We aim to collect only the information needed to respond to your
                enquiry and communicate with you.
              </p>
            </>
          ),
        },
        {
          heading: "How We Use Your Information",
          body: (
            <>
              <p>We use the information you provide to:</p>
              <ul>
                <li>Respond to your enquiries and requests</li>
                <li>Communicate with you about your business requirement</li>
                <li>Improve our website and services</li>
              </ul>
            </>
          ),
        },
        {
          heading: "Sharing of Information",
          body: (
            <p>
              We do not sell your personal information. We may share information
              with trusted service providers who help us operate our website and
              communications, only to the extent necessary and subject to
              appropriate safeguards, or where required by applicable law.
            </p>
          ),
        },
        {
          heading: "Data Retention",
          body: (
            <p>
              We retain the information you provide for as long as needed to
              respond to your enquiry and for legitimate business or legal
              purposes, after which it is removed or anonymised.
            </p>
          ),
        },
        {
          heading: "Your Choices",
          body: (
            <p>
              You may request access to, correction of, or deletion of the
              information you have shared with us by contacting us using the details
              below. We will respond to reasonable requests in line with applicable
              law.
            </p>
          ),
        },
        {
          heading: "Cookies & Analytics",
          body: (
            <p>
              This website may use essential cookies and privacy-respecting
              analytics to understand how the site is used and to improve the
              experience. You can control cookies through your browser settings.
            </p>
          ),
        },
        {
          heading: "Changes to This Policy",
          body: (
            <p>
              We may update this Privacy Policy from time to time. Any changes will
              be posted on this page with an updated revision date.
            </p>
          ),
        },
      ]}
    />
  );
}
