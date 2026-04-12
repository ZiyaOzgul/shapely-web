import type { Metadata } from "next";
import PageLayout from "@/components/landing/PageLayout";
import {
  FileCheck,
  Smartphone,
  KeyRound,
  Sparkles,
  CreditCard,
  Copyright,
  AlertTriangle,
  RefreshCw,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service – Shapely",
  description: "The terms and conditions governing your use of Shapely.",
};

function SectionHeading({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mt-10 mb-3">
      <div className="w-8 h-8 rounded-lg bg-[#5865F2]/10 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <h2 className="text-lg font-semibold text-[#191C1D]">{children}</h2>
    </div>
  );
}

export default function TermsPage() {
  return (
    <PageLayout>
      <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#5865F2] to-[#571BC1] mb-6" />
      <h1 className="text-3xl font-bold text-[#191C1D] mb-2">Terms of Service</h1>
      <p className="text-sm text-gray-400 mb-10">Last updated: April 2026</p>

      <p className="text-[#434656] leading-relaxed text-sm mb-8">
        Please read these Terms of Service carefully before using Shapely. By downloading or using
        the app, you agree to be bound by these terms.
      </p>

      <SectionHeading icon={<FileCheck size={16} className="text-[#5865F2]" />}>
        1. Acceptance of Terms
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        By accessing or using Shapely, you confirm that you are at least 13 years old and agree to
        these Terms of Service and our Privacy Policy. If you do not agree, do not use the service.
      </p>

      <SectionHeading icon={<Smartphone size={16} className="text-[#5865F2]" />}>
        2. Use of the Service
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Shapely grants you a limited, non-exclusive, non-transferable licence to use the app for
        personal and professional content creation. You may not use Shapely to generate spam,
        misinformation, or content that violates applicable laws or third-party platform policies.
        Automated or bulk usage beyond normal personal use is prohibited.
      </p>

      <SectionHeading icon={<KeyRound size={16} className="text-[#5865F2]" />}>
        3. User Accounts
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        You are responsible for maintaining the confidentiality of your account credentials and for
        all activity that occurs under your account. Notify us immediately at{" "}
        <a href="/contact" className="text-[#5865F2] hover:underline">support</a> if you suspect
        unauthorised access. We reserve the right to suspend accounts that violate these terms.
      </p>

      <SectionHeading icon={<Sparkles size={16} className="text-[#5865F2]" />}>
        4. AI-Generated Content
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Shapely uses AI to transform your input text. You are solely responsible for the content you
        input and any transformed output you choose to publish. AI-generated text may contain errors
        or inaccuracies — always review output before publishing. Shapely does not claim ownership
        of content you create using the service.
      </p>

      <SectionHeading icon={<CreditCard size={16} className="text-[#5865F2]" />}>
        5. Subscription &amp; Billing
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Shapely offers a free tier and a Pro subscription. Pro subscriptions are billed through the
        Apple App Store or Google Play Store via Adapty. Subscription fees are charged at the start
        of each billing period. Cancellations take effect at the end of the current period. Refunds
        are subject to the respective store&apos;s refund policy.
      </p>

      <SectionHeading icon={<Copyright size={16} className="text-[#5865F2]" />}>
        6. Intellectual Property
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        The Shapely name, logo, app design, and underlying technology are the intellectual property
        of Shapely and its developers. You retain ownership of the original content you input. You
        grant Shapely a limited licence to process your content solely for the purpose of delivering
        the transformation service.
      </p>

      <SectionHeading icon={<AlertTriangle size={16} className="text-[#5865F2]" />}>
        7. Limitation of Liability
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Shapely is provided &quot;as is&quot; without warranties of any kind. To the maximum extent permitted
        by law, Shapely and its developers shall not be liable for any indirect, incidental, or
        consequential damages arising from your use of the service.
      </p>

      <SectionHeading icon={<RefreshCw size={16} className="text-[#5865F2]" />}>
        8. Changes to Terms
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        We may update these Terms from time to time. Continued use of Shapely after changes are
        posted constitutes acceptance of the revised Terms. We will notify users of significant
        changes via in-app notice or email.
      </p>

      <SectionHeading icon={<Mail size={16} className="text-[#5865F2]" />}>
        9. Contact
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Questions about these Terms?{" "}
        <a href="/contact" className="text-[#5865F2] hover:underline">
          Contact us here
        </a>
        .
      </p>
    </PageLayout>
  );
}
