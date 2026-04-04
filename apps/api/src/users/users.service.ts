import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  and,
  asc,
  count,
  desc,
  eq,
  follows,
  isNotNull,
  not,
  or,
  sql,
  user,
} from '@beatwave/database';
import { DrizzleService } from 'src/drizzle/drizzle.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

const userSummaryColumns = {
  id: true,
  name: true,
  image: true,
  username: true,
} as const;

function normalizeUsername(username: string) {
  return username
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

export function escapeLikePattern(value: string) {
  return value.replace(/%/g, '\\%').replace(/_/g, '\\_');
}

export function getUserSearchScore(
  query: string,
  candidate: { username: string | null; name: string },
) {
  const trimmedQuery = query.trim();
  const normalizedUsernameQuery = normalizeUsername(trimmedQuery);
  const normalizedNameQuery = trimmedQuery.toLowerCase();
  const username = (candidate.username ?? '').toLowerCase();
  const name = candidate.name.toLowerCase();

  let score = 0;

  if (username === normalizedUsernameQuery) score += 100;
  if (username.startsWith(normalizedUsernameQuery)) score += 70;
  if (name.startsWith(normalizedNameQuery)) score += 50;
  if (username.includes(normalizedUsernameQuery)) score += 30;
  if (name.includes(normalizedNameQuery)) score += 10;

  return score;
}

@Injectable()
export class UsersService {
  constructor(private readonly drizzle: DrizzleService) {}

  private async getFollowersCount(id: string) {
    const [result] = await this.drizzle.db
      .select({ count: count() })
      .from(follows)
      .where(eq(follows.id_following, id));

    return Number(result?.count ?? 0);
  }

  private async getFollowingCount(id: string) {
    const [result] = await this.drizzle.db
      .select({ count: count() })
      .from(follows)
      .where(eq(follows.id_follower, id));

    return Number(result?.count ?? 0);
  }

  private formatProfile(
    profile: {
      id: string;
      name: string;
      email: string;
      image: string | null;
      username: string | null;
      displayUsername: string | null;
      followers: Array<{
        follower: {
          id: string;
          name: string;
          image: string | null;
          username: string | null;
        };
      }>;
      following: Array<{
        following: {
          id: string;
          name: string;
          image: string | null;
          username: string | null;
        };
      }>;
    },
    followersCount: number,
    followingCount: number,
    currentUserId?: string | null,
    includeEmail = false,
  ) {
    const followers = profile.followers.map((entry) => entry.follower);
    const following = profile.following.map((entry) => entry.following);

    return {
      id: profile.id,
      name: profile.name,
      image: profile.image,
      username: profile.username,
      displayUsername: profile.displayUsername,
      ...(includeEmail ? { email: profile.email } : {}),
      followersCount,
      followingCount,
      isFollowing: Boolean(
        currentUserId && followers.some((entry) => entry.id === currentUserId),
      ),
      isOwnProfile: currentUserId === profile.id,
      followers,
      following,
    };
  }

  private async getProfileByCondition(
    condition: ReturnType<typeof eq> | ReturnType<typeof and>,
    currentUserId?: string | null,
    includeEmail = false,
  ) {
    const profile = await this.drizzle.db.query.user.findFirst({
      where: condition,
      columns: {
        id: true,
        name: true,
        email: true,
        image: true,
        username: true,
        displayUsername: true,
      },
      with: {
        followers: {
          orderBy: (followFields, { desc }) => [desc(followFields.created_at)],
          with: {
            follower: {
              columns: userSummaryColumns,
            },
          },
        },
        following: {
          orderBy: (followFields, { desc }) => [desc(followFields.created_at)],
          with: {
            following: {
              columns: userSummaryColumns,
            },
          },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const [followersCount, followingCount] = await Promise.all([
      this.getFollowersCount(profile.id),
      this.getFollowingCount(profile.id),
    ]);

    return this.formatProfile(
      profile,
      followersCount,
      followingCount,
      currentUserId,
      includeEmail,
    );
  }

  async findMe(id: string) {
    return this.getProfileByCondition(eq(user.id, id), id, true);
  }

  async findByUsername(usernameValue: string, currentUserId?: string | null) {
    const normalizedUsername = normalizeUsername(usernameValue);

    return this.getProfileByCondition(
      eq(user.username, normalizedUsername),
      currentUserId,
      false,
    );
  }

  async isUsernameAvailable(usernameValue: string, currentUserId?: string) {
    if (!usernameValue) {
      return { available: false };
    }

    const normalizedUsername = normalizeUsername(usernameValue);

    if (normalizedUsername.length < 3) {
      return { available: false };
    }

    const existingUser = await this.drizzle.db.query.user.findFirst({
      where: currentUserId
        ? and(
            eq(user.username, normalizedUsername),
            not(eq(user.id, currentUserId)),
          )
        : eq(user.username, normalizedUsername),
      columns: {
        id: true,
      },
    });

    return {
      available: !existingUser,
    };
  }

  async searchUsers(query: string) {
    if (typeof query !== 'string') {
      return [];
    }

    const normalizedQuery = query.trim();

    if (normalizedQuery.length < 2) {
      return [];
    }

    const normalizedUsernameQuery = normalizeUsername(normalizedQuery);
    const escapedUsernameQuery = escapeLikePattern(normalizedUsernameQuery);
    const escapedNameQuery = escapeLikePattern(normalizedQuery);
    const usernamePrefixPattern = `${escapedUsernameQuery}%`;
    const namePrefixPattern = `${escapedNameQuery}%`;
    const usernameContainsPattern = `%${escapedUsernameQuery}%`;
    const nameContainsPattern = `%${escapedNameQuery}%`;
    const score = sql<number>`
      (
        CASE WHEN ${user.username} = ${normalizedUsernameQuery} THEN 100 ELSE 0 END +
        CASE WHEN ${user.username} ILIKE ${usernamePrefixPattern} ESCAPE '\\' THEN 70 ELSE 0 END +
        CASE WHEN ${user.name} ILIKE ${namePrefixPattern} ESCAPE '\\' THEN 50 ELSE 0 END +
        CASE WHEN ${user.username} ILIKE ${usernameContainsPattern} ESCAPE '\\' THEN 30 ELSE 0 END +
        CASE WHEN ${user.name} ILIKE ${nameContainsPattern} ESCAPE '\\' THEN 10 ELSE 0 END
      )
    `;

    const results = await this.drizzle.db
      .select({
        id: user.id,
        name: user.name,
        image: user.image,
        username: user.username,
        score,
      })
      .from(user)
      .where(
        and(
          isNotNull(user.username),
          or(
            sql`${user.username} ILIKE ${usernameContainsPattern} ESCAPE '\\'`,
            sql`${user.name} ILIKE ${nameContainsPattern} ESCAPE '\\'`,
          ),
        ),
      )
      .orderBy(desc(score), asc(user.name))
      .limit(8);

    return results.map((result) => ({
      id: result.id,
      name: result.name,
      image: result.image,
      username: result.username,
    }));
  }

  async updateMe(id: string, data: UpdateProfileDto) {
    const updateData: Partial<typeof user.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (typeof data.name === 'string') {
      const name = data.name.trim();

      if (name.length < 3) {
        throw new BadRequestException(
          'O nome deve ter pelo menos 3 caracteres',
        );
      }

      updateData.name = name;
    }

    if (typeof data.username === 'string') {
      const usernameValue = normalizeUsername(data.username);

      if (usernameValue.length < 3) {
        throw new BadRequestException(
          'O username deve ter pelo menos 3 caracteres',
        );
      }

      const availability = await this.isUsernameAvailable(usernameValue, id);

      if (!availability.available) {
        throw new ConflictException('Esse username já está em uso');
      }

      updateData.username = usernameValue;
      updateData.displayUsername = usernameValue;
    }

    if (Object.prototype.hasOwnProperty.call(data, 'image')) {
      updateData.image = data.image ?? null;
    }

    await this.drizzle.db.update(user).set(updateData).where(eq(user.id, id));

    return this.findMe(id);
  }

  async followByUsername(currentUserId: string, usernameValue: string) {
    const normalizedUsername = normalizeUsername(usernameValue);
    const userToFollow = await this.drizzle.db.query.user.findFirst({
      where: eq(user.username, normalizedUsername),
      columns: {
        id: true,
      },
    });

    if (!userToFollow) {
      throw new NotFoundException('Usuário não encontrado');
    }

    if (userToFollow.id === currentUserId) {
      throw new BadRequestException('Você não pode seguir o próprio perfil');
    }

    await this.drizzle.db
      .insert(follows)
      .values({
        id_following: userToFollow.id,
        id_follower: currentUserId,
      })
      .onConflictDoNothing();

    return this.findByUsername(normalizedUsername, currentUserId);
  }

  async unfollowByUsername(currentUserId: string, usernameValue: string) {
    const normalizedUsername = normalizeUsername(usernameValue);
    const userToUnfollow = await this.drizzle.db.query.user.findFirst({
      where: eq(user.username, normalizedUsername),
      columns: {
        id: true,
      },
    });

    if (!userToUnfollow) {
      throw new NotFoundException('Usuário não encontrado');
    }

    await this.drizzle.db
      .delete(follows)
      .where(
        and(
          eq(follows.id_following, userToUnfollow.id),
          eq(follows.id_follower, currentUserId),
        ),
      );

    return this.findByUsername(normalizedUsername, currentUserId);
  }
}
