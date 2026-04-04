import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { SearchQueryDto, SearchType } from './search-query.dto';

describe('SearchQueryDto', () => {
  it('falha quando q tem menos de 2 caracteres após trim', () => {
    const dto = plainToInstance(SearchQueryDto, { q: ' a ' });

    const errors = validateSync(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('rejeita type inválido', () => {
    const dto = plainToInstance(SearchQueryDto, { q: 'alex', type: 'invalid' });

    const errors = validateSync(dto);

    expect(errors.length).toBeGreaterThan(0);
  });

  it('aplica default all no type ausente', () => {
    const dto = plainToInstance(SearchQueryDto, { q: 'alex' });

    const errors = validateSync(dto);

    expect(errors).toHaveLength(0);
    expect(dto.type).toBe(SearchType.ALL);
  });
});
