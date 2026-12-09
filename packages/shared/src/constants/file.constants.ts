export const MB = 1024 * 1024;

export const MAX_IMAGE_SIZE = 2 * MB;
export const MAX_DOCUMENT_SIZE = 4 * MB;

export const ALLOWED_TOTAL_FILES = 3;

export const ALLOWABLE_IMAGE_FORMAT = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
] as const;

export const ALLOWABLE_DOC_FORMAT = ["application/pdf"] as const;
