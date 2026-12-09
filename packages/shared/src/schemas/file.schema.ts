import { z } from "zod";

import {
  ALLOWABLE_IMAGE_FORMAT,
  MAX_IMAGE_SIZE,
} from "../constants/file.constants.js";

export const imageFileMetadataSchema = z.object({
  mimetype: z.enum(ALLOWABLE_IMAGE_FORMAT, {
    error: "Invalid image file type",
  }),
  size: z
    .number()
    .positive("File cannot be empty")
    .max(MAX_IMAGE_SIZE, "Image must not exceed 2 MB"),
  originalname: z.string().min(1, "Invalid filename"),
});

export type ImageMetadataSchemaType = z.infer<typeof imageFileMetadataSchema>;
