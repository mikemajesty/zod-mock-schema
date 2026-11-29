import { faker } from '@faker-js/faker';
import { z } from 'zod';
import { MockFactory, MockManyOptions, MockOptions } from './types';
/**
 * A mock data generator based on Zod schemas.
 * 
 * This class provides methods to generate realistic mock data that conforms to
 * specified Zod schemas, useful for testing, development, and prototyping.
 */
export declare class ZodMockSchema<T> {
  /**
   * The Faker.js instance used for generating realistic fake data.
  //  * @type {Faker}
   */
  readonly faker: typeof faker;
  
  /**
   * The Zod schema that defines the structure and validation rules for generated data.
   * @type {z.ZodSchema<T>}
   */
  readonly schema: z.ZodType<T>;
  
  /**
   * Creates a new instance of ZodMockSchema.
   * 
   * @param {z.ZodType<Partial<T>>} schema - The Zod schema to use for data generation and validation.
   * @example
   * const userSchema = z.object({
   *   name: z.string(),
   *   email: z.string().email()
   * });
   * const userMock = new ZodMockSchema(userSchema);
   */
  constructor(schema: z.ZodType<Partial<T>>);
  
  /**
   * Generates a single mock data object based on the configured Zod schema.
   * 
   * @template D - The type of data to generate (must extend the schema type T).
   * @param {MockOptions<T>} [options] - Configuration options for customizing the generated data.
   * @returns {D} A mock data object that conforms to the Zod schema.
   * @example
   * const user = userMock.generate({
   *   overrides: { name: 'Custom Name' }
   * });
   */
  generate<TResult>(options: MockOptions<T, TResult> & {
    factory: MockFactory<T, TResult>;
  }): TResult;
  generate<D extends T>(options?: MockOptions<T>): D;
  
  /**
   * Generates multiple mock data objects based on the configured Zod schema.
   * 
   * @template D - The type of data to generate (must extend the schema type T).
   * @param {number} count - The number of mock objects to generate.
   * @param {MockManyOptions<T>} [options] - Configuration options for customizing the generated data.
   * @returns {D[]} An array of mock data objects that conform to the Zod schema.
   * @example
   * const users = userMock.generateMany(5, {
   *   overrides: { active: true }
   * });
   */
  generateMany<TResult>(count: number, options: MockManyOptions<T, TResult> & {
    factory: MockFactory<T, TResult>;
  }): TResult[];
  generateMany<D extends T>(count: number, options?: MockManyOptions<T>): D[];

    /**
   * Creates a new `ZodMockSchema` instance with its generic type automatically
   * inferred from the given Zod schema.
   *
   * Unlike `new ZodMockSchema(schema)` — which cannot infer `T` from a
   * `z.ZodSchema<T>` argument and falls back to `unknown` — this static factory
   * ties `T` to `z.infer<S>`, so `factory` callbacks and return types are fully
   * typed.
   *
   * @template S - The Zod schema type (any `z.ZodType`).
   * @param {S} schema - The Zod schema used to generate mock data.
   * @returns {ZodMockSchema<z.infer<S>>} A mock instance whose `T` is the inferred output type of the schema.
   * @example
   * const roleMock = ZodMockSchema.create(RoleEntitySchema);
   * // roleMock: ZodMockSchema<InferSchema<typeof RoleEntitySchema>>
   *
   * roleMock.generate({
   *   overrides: { name: 'ADMIN' },
   *   factory: (data) => new RoleEntity(data), // data is fully typed ✅
   * });
   */
  static create<S extends z.ZodType>(schema: S): ZodMockSchema<z.infer<S>>;

}