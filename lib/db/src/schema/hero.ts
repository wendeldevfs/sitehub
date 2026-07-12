import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const heroTable = pgTable("hero_content", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().default("Wendel"),
  subtitle: text("subtitle").notNull().default("Web Designer"),
  cta1Text: text("cta1_text").notNull().default("Ver Projetos"),
  cta2Text: text("cta2_text").notNull().default("Entrar em Contato"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
});

export const insertHeroSchema = createInsertSchema(heroTable).omit({ id: true, updatedAt: true });
export type InsertHero = z.infer<typeof insertHeroSchema>;
export type Hero = typeof heroTable.$inferSelect;
