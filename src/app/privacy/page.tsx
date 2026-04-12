import type { Metadata } from "next";
import PageLayout from "@/components/landing/PageLayout";
import { Database, Cpu, ShieldCheck, Plug, UserCheck, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy – Shapely",
  description: "How Shapely collects, uses, and protects your data.",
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

export default function PrivacyPage() {
  return (
    <PageLayout>
      <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#5865F2] to-[#571BC1] mb-6" />
      <h1 className="text-3xl font-bold text-[#191C1D] mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-400 mb-10">Last updated: April 2026</p>

      <p className="text-[#434656] leading-relaxed text-sm mb-8">
        At Shapely, your privacy matters. This policy explains what data we collect, how we use it,
        and the choices you have. By using Shapely, you agree to the practices described here.
      </p>

      <SectionHeading icon={<Database size={16} className="text-[#5865F2]" />}>
        1. Information We Collect
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        We collect information you provide directly — such as your name, email address, and password
        when you create an account. We also collect usage data (features used, transformations
        performed, platform selections), device information (OS, app version), and content you
        submit for transformation. We do not sell your data to third parties.
      </p>

      <SectionHeading icon={<Cpu size={16} className="text-[#5865F2]" />}>
        2. How We Use Your Information
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Your data is used to provide and improve the Shapely service, including processing your
        text through our AI engine, syncing your transformation history across devices, personalising
        your experience (default tone, language preferences), and communicating service updates or
        support responses to you.
      </p>

      <SectionHeading icon={<ShieldCheck size={16} className="text-[#5865F2]" />}>
        3. Data Storage &amp; Security
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Your account and history data is stored in Google Firebase / Cloud Firestore. Firebase
        encrypts data at rest and in transit. We apply industry-standard security practices and
        regularly review our data handling procedures. No method of transmission over the internet
        is 100% secure, and we cannot guarantee absolute security.
      </p>

      <SectionHeading icon={<Plug size={16} className="text-[#5865F2]" />}>
        4. Third-Party Services
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Shapely integrates with the following third-party services to deliver its functionality:
      </p>
      <ul className="mt-3 space-y-1.5 text-sm text-[#434656] list-disc list-inside">
        <li><span className="font-medium text-[#191C1D]">OpenAI</span> — processes your text for AI transformation. Content is sent to OpenAI&apos;s API per their data usage policies.</li>
        <li><span className="font-medium text-[#191C1D]">Firebase (Google)</span> — authentication and database storage.</li>
        <li><span className="font-medium text-[#191C1D]">Adapty</span> — manages Pro subscription billing and entitlements.</li>
      </ul>

      <SectionHeading icon={<UserCheck size={16} className="text-[#5865F2]" />}>
        5. Your Rights
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        You may request access to, correction of, or deletion of your personal data at any time.
        To delete your account and associated data, use the &quot;Delete Account&quot; option in the app&apos;s
        Profile settings. For data export or other requests, contact us at the address below.
      </p>

      <SectionHeading icon={<Mail size={16} className="text-[#5865F2]" />}>
        6. Contact
      </SectionHeading>
      <p className="text-[#434656] leading-relaxed text-sm">
        Questions about this policy?{" "}
        <a href="/contact" className="text-[#5865F2] hover:underline">
          Contact us here
        </a>
        .
      </p>
    </PageLayout>
  );
}
