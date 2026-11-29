import { z } from "zod";
import { ZodMockSchema } from "../zod-mock-schema.js";

describe("ZodPipe", () => {
  describe("transform without restrictive out", () => {
    const schema = z.object({
      id: z.uuid(),
      name: z
        .string()
        .transform((v) => v.trim().replace(/ /g, "_").toUpperCase()),
    });

    it("should apply the transform to the generated value", () => {
      const mock = new ZodMockSchema(schema);
      const data = mock.generate();

      expect(data.name).toBe(data.name.toUpperCase());
      expect(data.name).not.toContain(" ");
    });

    it("should apply the transform even when overrides are provided", () => {
      const mock = new ZodMockSchema(schema);
      const data = mock.generate({ overrides: { name: "mike lima" } });

      expect(data.name).toBe("MIKE_LIMA");
    });
  });

  describe("transform with a restrictive out", () => {
    it("should throw when the out has constraints that the input does not satisfy", () => {
      const schema = z.object({
        code: z
          .string()
          .transform((v) => v.toUpperCase())
          .pipe(z.string().min(100)),
      });

      const mock = new ZodMockSchema(schema);

      expect(() => mock.generate()).toThrow(/Too small/);
    });
  });

  describe("nested pipe (Name pattern from RoleEntitySchema)", () => {
    const Name = z
      .string()
      .transform((v) => v.trim().replace(/ /g, "_").toUpperCase());

    const schema = z.object({
      id: z.uuid(),
      name: Name,
    });

    it("should apply the nested transform", () => {
      const mock = new ZodMockSchema(schema);
      const data = mock.generate();

      expect(data.name).toBe(data.name.toUpperCase());
    });
  });

  describe("Transform execution", () => {
    it("should execute the transform when the pipe out is a pure ZodTransform", () => {
      const schema = z.string().transform((v) => v.toUpperCase());

      const mock = new ZodMockSchema(schema);
      const data = mock.generate();

      expect(data).toBe(data.toUpperCase());
    });

    it("should execute the nested transform inside an object", () => {
      const Name = z
        .string()
        .transform((v) => v.trim().replace(/ /g, "_").toUpperCase());

      const schema = z.object({
        id: z.uuid(),
        name: Name,
      });

      const mock = new ZodMockSchema(schema);
      const data = mock.generate();

      expect(data.name).toBe(data.name.toUpperCase());
      expect(data.name).not.toContain(" ");
    });

    it("should apply the transform even with overrides", () => {
      const schema = z.object({
        name: z
          .string()
          .transform((v) => v.trim().replace(/ /g, "_").toUpperCase()),
      });

      const mock = new ZodMockSchema(schema);
      const data = mock.generate({ overrides: { name: "mike lima" } });

      expect(data.name).toBe("MIKE_LIMA");
    });
  });
});
