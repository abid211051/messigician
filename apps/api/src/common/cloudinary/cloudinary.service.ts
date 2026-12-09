import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { readFile, unlink } from 'node:fs/promises';
import { v2 as cloudinary } from 'cloudinary';

export const CLOUDINARY_FOLDER = 'messigician';

interface CloudinaryImage {
  url: string;
  public_id: string;
}

@Injectable()
export class CloudinaryService {
  private readonly logger = new Logger(CloudinaryService.name);

  constructor(config: ConfigService) {
    cloudinary.config({
      cloud_name: config.getOrThrow<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: config.getOrThrow<string>('CLOUDINARY_API_KEY'),
      api_secret: config.getOrThrow<string>('CLOUDINARY_API_SECRET'),
    });
  }

  async uploadImage(
    file?: Express.Multer.File,
  ): Promise<CloudinaryImage | null> {
    if (!file) return null;
    try {
      return new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: CLOUDINARY_FOLDER,
              transformation: [{ quality: 'auto', fetch_format: 'auto' }],
            },
            (err, result) => {
              if (err) return reject(err);
              if (!result) return reject(new Error('File Upload Failed'));
              resolve({
                url: result.secure_url,
                public_id: result.public_id,
              });
            },
          )
          .end(file.buffer);
      });
    } catch (error) {
      this.logger.warn(
        `Image Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );

      return null;
    }
  }

  async uploadImages(
    files: Express.Multer.File[] = [],
  ): Promise<CloudinaryImage[]> {
    const results = await Promise.all(
      files.map((file) => this.uploadImage(file)),
    );

    return results.filter((image): image is CloudinaryImage => image !== null);
  }

  async deleteImage(publicId: string): Promise<void> {
    await cloudinary.uploader.destroy(publicId);
  }
}
