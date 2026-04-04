import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { S3Client } from '@aws-sdk/client-s3';
import { PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { v7 as uuidv7 } from 'uuid';

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

@Injectable()
export class StorageService {
  private client: S3Client;
  private bucketName = process.env.R2_BUCKET;
  private bucketUrl = process.env.R2_BUCKET_URL;

  constructor() {
    this.client = new S3Client({
      region: process.env.R2_REGION,
      endpoint: process.env.R2_ENDPOINT,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
      },
      forcePathStyle: true,
    });
  }

  async uploadFile({
    file,
    isPublic,
  }: {
    file: Express.Multer.File;
    isPublic: boolean;
  }) {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(
        `Tipo de arquivo nao permitido. Tipos aceitos: ${ALLOWED_MIME_TYPES.join(', ')}`,
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      throw new BadRequestException('Arquivo excede o limite de 5MB');
    }

    try {
      const extension = file.originalname.split('.').pop()?.toLowerCase() ?? '';
      const safeExtension = /^[a-z0-9]{1,10}$/.test(extension)
        ? `.${extension}`
        : '';
      const key = `${Date.now()}_${uuidv7()}${safeExtension}`;

      const command = new PutObjectCommand({
        Bucket: this.bucketName,
        Key: key,
        Body: file.buffer,
        ContentType: file.mimetype,
        ACL: isPublic ? 'public-read' : 'private',
      });

      await this.client.send(command);

      return {
        url: `${this.bucketUrl}/${key}`,
        key: key,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        'Falha ao fazer upload do arquivo',
      );
    }
  }

  async removeFile(key: string) {
    try {
      const command = new DeleteObjectCommand({
        Bucket: this.bucketName,
        Key: key,
      });
      await this.client.send(command);
    } catch (error) {
      throw new InternalServerErrorException('Falha ao remover o arquivo');
    }
  }
}
