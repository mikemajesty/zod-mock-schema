import { z } from 'zod';
import { ZodMockSchema } from '../zod-mock-schema.js';

describe('ZodCustom', () => {
  it('should throw with an actionable message', () => {
    const schema = z.object({
      id: z.uuid(),
      custom: z.custom<string>((v) => typeof v === 'string' && v.startsWith('x_'))
    });

    const mock = new ZodMockSchema(schema);

    expect(() => mock.generate()).toThrow(/Unsupported Zod type: Custom/);
    expect(() => mock.generate()).toThrow(/z\.custom\(\) provides only a validation predicate/);
    expect(() => mock.generate()).toThrow(/Use a concrete Zod type instead/);
  });

  it('should throw even at the root level', () => {
    const schema = z.custom<Date>((v) => v instanceof Date);
    const mock = new ZodMockSchema(schema);

    expect(() => mock.generate()).toThrow(/Unsupported Zod type: Custom/);
  });

  it('should throw on the first generateMany call', () => {
    const schema = z.object({
      custom: z.custom<number>((v) => typeof v === 'number')
    });

    const mock = new ZodMockSchema(schema);

    expect(() => mock.generateMany(3)).toThrow(/Unsupported Zod type: Custom/);
  });
});