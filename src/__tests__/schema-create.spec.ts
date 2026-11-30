import { z } from "zod";
import { ZodMockSchema } from "../zod-mock-schema.js";

describe("ZodMockSchema.create", () => {
  it("should infer the output type from the schema", () => {
    const schema = z.object({
      id: z.uuid(),
      name: z.string(),
      age: z.number().int(),
    });

    const mock = ZodMockSchema.create(schema);

    const _typeCheck: ZodMockSchema<{ id: string; name: string; age: number }> =
      mock;

    expect(_typeCheck).toBe(mock);
  });

  it("should infer the output type through transforms", () => {
    const schema = z.object({
      name: z.string().transform((v) => v.toUpperCase()),
    });

    const mock = ZodMockSchema.create(schema);

    const _typeCheck: ZodMockSchema<{ name: string }> = mock;

    expect(_typeCheck).toBe(mock);
  });

  it("should produce data matching the inferred type", () => {
    const schema = z.object({
      id: z.uuid(),
      name: z.string(),
    });

    const mock = ZodMockSchema.create(schema);
    const data = mock.generate();

    expect(typeof data.id).toBe("string");
    expect(typeof data.name).toBe("string");
  });

  test("should gererante regex mock", () => {
    const Name = z
      .string()
      .regex(/^[a-z]+:[a-z]+$/)
      .transform((value) => value.trim().replace(/ /g, "_").toLowerCase())
      .refine((val) => val.includes(":"), {
        message: "permission must contains ':'",
      });

    const mock = new ZodMockSchema(Name);

    const gegenerated = mock.generate()
    expect(gegenerated).toContain(`:`)
  });
});
