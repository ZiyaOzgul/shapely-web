import type { Metadata } from "next";
import { Mail, MessageCircle, Clock } from "lucide-react";
import PageLayout from "@/components/landing/PageLayout";

export const metadata: Metadata = {
  title: "Contact – Shapely",
  description: "Get in touch with the Shapely team.",
};

export default function ContactPage() {
  return (
    <PageLayout>
      <div className="w-12 h-1 rounded-full bg-gradient-to-r from-[#5865F2] to-[#571BC1] mb-6" />
      <h1 className="text-3xl font-bold text-[#191C1D] mb-2">Contact Us</h1>
      <p className="text-sm text-gray-400 mb-10">We&apos;d love to hear from you.</p>

      <p className="text-[#434656] leading-relaxed text-sm mb-10">
        Have a question, feedback, or need support? Reach out and our team will get back to you
        as soon as possible.
      </p>

      {/* Email card */}
      <a
        href="mailto:support@shapely.app"
        className="flex items-start gap-4 bg-white border border-black/8 rounded-2xl p-6 hover:border-[#5865F2]/30 hover:shadow-lg hover:shadow-[#5865F2]/5 transition-all group mb-4"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5865F2] to-[#571BC1] flex items-center justify-center shrink-0">
          <Mail size={18} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#191C1D] mb-0.5 group-hover:text-[#5865F2] transition-colors">
            Email Support
          </p>
          <p className="text-sm text-[#434656]">support@shapely.app</p>
        </div>
      </a>

      {/* Response time card */}
      <div className="flex items-start gap-4 bg-white border border-black/8 rounded-2xl p-6 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#F8F9FA] border border-black/8 flex items-center justify-center shrink-0">
          <Clock size={18} className="text-[#434656]" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#191C1D] mb-0.5">Response Time</p>
          <p className="text-sm text-[#434656]">
            We typically respond within 24 hours on business days.
          </p>
        </div>
      </div>

      {/* Bug reports card */}
      <div className="flex items-start gap-4 bg-white border border-black/8 rounded-2xl p-6">
        <div className="w-10 h-10 rounded-xl bg-[#F8F9FA] border border-black/8 flex items-center justify-center shrink-0">
          <MessageCircle size={18} className="text-[#434656]" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#191C1D] mb-0.5">Bug Reports & Feature Requests</p>
          <p className="text-sm text-[#434656]">
            Found a bug or have an idea? Send us an email with the details and we&apos;ll look into it.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
