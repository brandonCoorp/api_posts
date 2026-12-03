import { Model } from 'sequelize';

/**
 * Converts ORM query results at the repository boundary, preserving dates and JSON fields.
 * */
export class RepositoryResultMapper {
  static toData<T>(value: unknown): T {
    return this.toPlainValue(value) as T;
  }

  private static toPlainValue(value: unknown): unknown {
    if (value instanceof Model) {
      return value.get({ plain: true });
    }
    if (Array.isArray(value)) {
      return value.map((item: unknown) => this.toPlainValue(item));
    }
    if (
      value !== null &&
      typeof value === 'object' &&
      Object.getPrototypeOf(value) === Object.prototype
    ) {
      return Object.fromEntries(
        Object.entries(value).map(([key, item]) => [key, this.toPlainValue(item)]),
      );
    }
    return value;
  }
}
