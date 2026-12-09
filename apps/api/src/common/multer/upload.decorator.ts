import { UseInterceptors } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { multerOptions } from './multer.config.js';
import { ALLOWED_TOTAL_FILES } from '@repo/shared';

export const uploadSingle = UseInterceptors(
  FileInterceptor('file', {
    ...multerOptions,
    limits: {
      ...multerOptions.limits,
      files: 1,
    },
  }),
);

export const uploadMultiple = UseInterceptors(
  FilesInterceptor('files', ALLOWED_TOTAL_FILES, multerOptions),
);
