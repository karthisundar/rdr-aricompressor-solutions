import { FileText, Download, ExternalLink } from "lucide-react";
import {
  getResolvedBrochureUrls,
  type ProductBrochure,
} from "@/data/brochures";

interface BrochureDownloadCardProps {
  brochure: ProductBrochure;
  buttonLabel?: string;
}

export function BrochureDownloadCard({
  brochure,
  buttonLabel = "Download Brochure",
}: BrochureDownloadCardProps) {
  const { downloadUrl, previewUrl } = getResolvedBrochureUrls(brochure);

  if (!downloadUrl) return null;

  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-xl border border-[#293746] bg-[#151E28] p-5 shadow-md transition-colors hover:border-[#F28C28]/60">
      <div className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#F28C28]/35 bg-[#F28C28]/10 text-[#F28C28]">
          <FileText className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#3C82C5]/40 bg-[#3C82C5]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#5A9BD8]">
              {brochure.category}
            </span>
            {brochure.model && (
              <span className="rounded-full border border-[#293746] bg-[#0B0F14] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#A7B3C2]">
                {brochure.model}
              </span>
            )}
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#F28C28]">
              {brochure.fileType.toUpperCase()}
            </span>
          </div>
          <h3 className="mt-2 text-base font-bold leading-snug text-[#F5F7FA]">
            {brochure.title}
          </h3>
          {brochure.description && (
            <p className="mt-1.5 text-xs leading-relaxed text-[#A7B3C2] sm:text-sm">
              {brochure.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-[#293746] pt-4 sm:flex-row">
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#F28C28] px-4 py-2.5 text-xs font-bold text-[#0B0F14] transition-colors hover:bg-[#FFA448] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
        >
          <Download className="h-3.5 w-3.5" aria-hidden />
          {buttonLabel}
        </a>
        {previewUrl && (
          <a
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#293746] bg-[#1C2733] px-4 py-2.5 text-xs font-bold text-[#F5F7FA] transition-colors hover:border-[#F28C28] hover:text-[#F28C28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C28]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            Preview
          </a>
        )}
      </div>
    </article>
  );
}
