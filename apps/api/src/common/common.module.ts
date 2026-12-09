import { Module } from '@nestjs/common';
import { CloudinaryService } from './cloudinary/cloudinary.service.js';

@Module({
  imports: [],
  providers: [CloudinaryService],
  exports: [CloudinaryService],
})
export class CommonModule {}
