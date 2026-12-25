/**
 * Centralized Google Drive Media & Asset Configuration — RDR Air Solutions
 *
 * IMPORTANT (Static Website Security):
 * - NEVER put private Google Drive API keys, OAuth secrets, or service account
 *   credentials in frontend/client code.
 * - For public Google Drive assets, set sharing to:
 *   Right-click file -> Share -> General access -> "Anyone with the link" (Viewer).
 * - Copy the FILE_ID from: https://drive.google.com/file/d/<FILE_ID>/view
 *
 * Local fallback images under `/public/images/...` are used automatically
 * whenever a Google Drive file ID has not been configured yet.
 */

export interface MediaFolderConfig {
  label: string;
  driveFolderId: string;
  localFallbackDir: string;
}

export const driveMediaFolders: Record<string, MediaFolderConfig> = {
  home: {
    label: "Website Images / Home",
    driveFolderId: "",
    localFallbackDir: "/images/hero",
  },
  fixedSpeedScrew: {
    label: "Website Images / Fixed Speed Screw Compressors",
    driveFolderId: "",
    localFallbackDir: "/images/screw-compressors",
  },
  variableSpeedScrew: {
    label: "Website Images / Variable Speed Screw Compressors",
    driveFolderId: "",
    localFallbackDir: "/images/screw-compressors",
  },
  pistonCompressors: {
    label: "Website Images / Piston Air Compressors",
    driveFolderId: "",
    localFallbackDir: "/images/piston-compressors",
  },
  highPressureCompressors: {
    label: "Website Images / High Pressure Air Compressors",
    driveFolderId: "",
    localFallbackDir: "/images/products/high-pressure-compressors",
  },
  airPipelineSystems: {
    label: "Website Images / Air Pipeline Systems",
    driveFolderId: "",
    localFallbackDir: "/images/products/pipeline-systems",
  },
  airDryers: {
    label: "Website Images / Air Dryers",
    driveFolderId: "",
    localFallbackDir: "/images/air-dryers",
  },
  airFilters: {
    label: "Website Images / Air Filters",
    driveFolderId: "",
    localFallbackDir: "/images/air-filters",
  },
  airReceiverTanks: {
    label: "Website Images / Air Receiver Tanks",
    driveFolderId: "",
    localFallbackDir: "/images/receiver-tanks",
  },
  compressorAccessoriesSpares: {
    label: "Website Images / Compressor Accessories & Spares",
    driveFolderId: "",
    localFallbackDir: "/images/spare-parts-support",
  },
  pneumaticAccessories: {
    label: "Website Images / Pneumatic Accessories",
    driveFolderId: "",
    localFallbackDir: "/images/products/pneumatic-accessories",
  },
  hydraulicHoses: {
    label: "Website Images / Hydraulic Hoses & Fittings",
    driveFolderId: "",
    localFallbackDir: "/images/products/hydraulic-hoses",
  },
  sparePartsSupport: {
    label: "Website Images / Spare Parts Support",
    driveFolderId: "",
    localFallbackDir: "/images/spare-parts-support",
  },
  services: {
    label: "Website Images / Services",
    driveFolderId: "",
    localFallbackDir: "/images/services",
  },
  productBrochures: {
    label: "Product Brochures",
    driveFolderId: "",
    localFallbackDir: "",
  },
  serviceBrochures: {
    label: "Service Brochures",
    driveFolderId: "",
    localFallbackDir: "",
  },
};

/**
 * Generates a stable public Google Drive thumbnail/image URL.
 * Works best when the file is shared as "Anyone with the link" (Viewer).
 */
export function getDriveImageUrl(fileId: string, width = 1200): string {
  const clean = fileId.trim();
  if (!clean) return "";
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(clean)}&sz=w${width}`;
}

/**
 * Generates a direct download URL for a public Google Drive PDF brochure.
 */
export function getDrivePdfDownloadUrl(fileId: string): string {
  const clean = fileId.trim();
  if (!clean) return "";
  return `https://drive.google.com/uc?export=download&id=${encodeURIComponent(clean)}`;
}

/**
 * Generates a browser preview URL for a public Google Drive PDF brochure.
 */
export function getDrivePdfPreviewUrl(fileId: string): string {
  const clean = fileId.trim();
  if (!clean) return "";
  return `https://drive.google.com/file/d/${encodeURIComponent(clean)}/view`;
}

/**
 * Resolves a product/service image preferring an active Google Drive file ID,
 * and gracefully falling back to the verified local asset path.
 */
export function resolveMediaSrc(
  localFallback: string,
  driveFileId?: string,
  width = 1200
): string {
  if (driveFileId && driveFileId.trim()) {
    return getDriveImageUrl(driveFileId, width);
  }
  return localFallback;
}
