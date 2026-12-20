/**
 * Centralized Google Drive Product Brochure Configuration
 *
 * HOW TO ACTIVATE A BROCHURE:
 * 1. Upload your PDF brochure to Google Drive.
 * 2. Right-click the file -> Share -> General access -> "Anyone with the link" (Viewer).
 * 3. Copy the file ID from the share URL:
 *    https://drive.google.com/file/d/<GOOGLE_DRIVE_FILE_ID>/view
 * 4. Paste that ID into `driveFileId`, set `downloadUrl` / `previewUrl` using the
 *    helpers below, and set `active: true`.
 *
 * IMPORTANT:
 * Only brochures with `active: true` AND a non-empty `driveFileId` are rendered
 * on the live website. No fake/dummy PDF links are shown.
 */

export interface ProductBrochure {
  id: string;
  title: string;
  category: string;
  model?: string;
  productSlug?: string;
  description?: string;
  driveFileId: string;
  downloadUrl: string;
  previewUrl?: string;
  fileType: "pdf";
  active: boolean;
}

export function buildDriveDownloadUrl(driveFileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveFileId.trim())}`;
}

export function buildDrivePreviewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${encodeURIComponent(driveFileId.trim())}/view`;
}

/**
 * Add your real Google Drive file IDs below and switch `active: true`.
 * To have Antigravity extract technical specs automatically from brochures,
 * upload the PDF files into this workspace or share accessible links.
 */
export const brochures: ProductBrochure[] = [
  {
    id: "sl-7-tank-mounted-brochure",
    title: "SL 7 Tank-Mounted Screw Compressor Brochure",
    category: "Screw Air Compressors",
    model: "SL 7",
    productSlug: "sl-7-tank-mounted-screw-compressor",
    description:
      "Technical datasheet for the SL 7 tank-mounted rotary screw compressor with integrated air dryer.",
    driveFileId: "",
    downloadUrl: "",
    previewUrl: "",
    fileType: "pdf",
    active: false,
  },
  {
    id: "sl-22-base-mounted-brochure",
    title: "SL 22 Base-Mounted Screw Compressor Brochure",
    category: "Screw Air Compressors",
    model: "SL 22",
    productSlug: "sl-22-base-mounted-screw-compressor",
    description:
      "Technical datasheet for the SL 22 base-mounted rotary screw air compressor.",
    driveFileId: "",
    downloadUrl: "",
    previewUrl: "",
    fileType: "pdf",
    active: false,
  },
  {
    id: "sl-30-7v-brochure",
    title: "SL 30 7V Screw Compressor Technical Datasheet",
    category: "Screw Air Compressors",
    model: "SL 30 7 V",
    productSlug: "sl-30-7v-screw-compressor",
    description:
      "Verified 30 kW, 5.07 m³/min, 7 bar.g screw compressor datasheet and installation overview.",
    driveFileId: "",
    downloadUrl: "",
    previewUrl: "",
    fileType: "pdf",
    active: false,
  },
  {
    id: "air-dryer-brochure",
    title: "Refrigerated Air Dryer Catalog",
    category: "Air Dryers",
    productSlug: "refrigerated-compressed-air-dryer",
    description:
      "Technical overview of industrial refrigerated compressed air dryers.",
    driveFileId: "",
    downloadUrl: "",
    previewUrl: "",
    fileType: "pdf",
    active: false,
  },
  {
    id: "inline-filter-brochure",
    title: "Inline Compressed Air Filter Datasheet",
    category: "Air Filters",
    productSlug: "inline-compressed-air-filter",
    description:
      "Filtration specifications and differential pressure gauge details.",
    driveFileId: "",
    downloadUrl: "",
    previewUrl: "",
    fileType: "pdf",
    active: false,
  },
  {
    id: "air-receiver-brochure",
    title: "Vertical Air Receiver Tank Datasheet",
    category: "Air Receiver Tanks",
    productSlug: "vertical-air-receiver-tank",
    description:
      "Dimensional and mounting details for vertical industrial air receiver tanks.",
    driveFileId: "",
    downloadUrl: "",
    previewUrl: "",
    fileType: "pdf",
    active: false,
  },
];

function isBrochureAvailable(b: ProductBrochure): boolean {
  return Boolean(b.active && (b.driveFileId.trim() || b.downloadUrl.trim()));
}

export function getResolvedBrochureUrls(b: ProductBrochure): {
  downloadUrl: string;
  previewUrl?: string;
} {
  const id = b.driveFileId.trim();
  return {
    downloadUrl: b.downloadUrl.trim() || (id ? buildDriveDownloadUrl(id) : ""),
    previewUrl: b.previewUrl?.trim() || (id ? buildDrivePreviewUrl(id) : undefined),
  };
}

export function getActiveBrochures(): ProductBrochure[] {
  return brochures.filter(isBrochureAvailable);
}

export function getBrochuresForProduct(
  productSlug: string,
  category?: string
): ProductBrochure[] {
  const active = getActiveBrochures();
  const exact = active.filter((b) => b.productSlug === productSlug);
  if (exact.length > 0) return exact;
  if (category) {
    return active.filter((b) => b.category === category);
  }
  return [];
}

export function getBrochuresForCategory(category: string): ProductBrochure[] {
  return getActiveBrochures().filter((b) => b.category === category);
}
