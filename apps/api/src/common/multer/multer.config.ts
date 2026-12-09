import { BadRequestException } from '@nestjs/common';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import {
  ALLOWABLE_IMAGE_FORMAT,
  ALLOWED_TOTAL_FILES,
  MAX_IMAGE_SIZE,
} from '@repo/shared';
import { memoryStorage } from 'multer';

export const multerOptions: MulterOptions = {
  storage: memoryStorage(),

  limits: {
    fileSize: MAX_IMAGE_SIZE,
    files: ALLOWED_TOTAL_FILES,
  },
  fileFilter: (req, file, cb) => {
    if (ALLOWABLE_IMAGE_FORMAT.includes(file.mimetype as any)) {
      return cb(null, true);
    }
    return cb(new BadRequestException('Unsupported File Type'), false);
  },
};
