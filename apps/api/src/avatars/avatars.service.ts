import { Injectable } from '@nestjs/common';
import { eq, user } from '@beatwave/database';
import { DrizzleService } from 'src/drizzle/drizzle.service';

@Injectable()
export class AvatarsService {
  constructor(private readonly drizzle: DrizzleService) {}

  private extractStorageKey(url: string | null) {
    if (!url) {
      return null;
    }

    try {
      const parsedUrl = new URL(url);
      return parsedUrl.pathname.replace(/^\//, '') || null;
    } catch {
      return null;
    }
  }

  async findOne(id: string) {
    const avatarUser = await this.drizzle.db.query.user.findFirst({
      where: eq(user.id, id),
      columns: {
        id: true,
        image: true,
      },
    });

    if (!avatarUser) {
      return null;
    }

    return {
      id: avatarUser.id,
      photo_url: avatarUser.image,
    };
  }

  async update(id: string, photoURL: string) {
    const [avatarUser] = await this.drizzle.db
      .update(user)
      .set({
        image: photoURL,
        updatedAt: new Date(),
      })
      .where(eq(user.id, id))
      .returning({
        id: user.id,
        image: user.image,
      });

    return {
      id: avatarUser.id,
      photo_url: avatarUser.image,
    };
  }

  async userOwnsAvatarKey(id: string, key: string) {
    const avatar = await this.findOne(id);
    return this.extractStorageKey(avatar?.photo_url ?? null) === key;
  }
}
