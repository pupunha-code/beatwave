import { escapeLikePattern, getUserSearchScore } from './users.service';

describe('UsersService helpers', () => {
  it('match exato de username tem score maior que match parcial', () => {
    const exactScore = getUserSearchScore('alex', {
      username: 'alex',
      name: 'Alex',
    });
    const partialScore = getUserSearchScore('alex', {
      username: 'alex_music',
      name: 'Alex Music',
    });

    expect(exactScore).toBeGreaterThan(partialScore);
  });

  it('escapa % e _ para nao virarem wildcard no LIKE', () => {
    expect(escapeLikePattern('al%_ex')).toBe('al\\%\\_ex');
  });
});
