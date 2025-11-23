import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const children = pgTable("children", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  childName: text("child_name").notNull(),
  classLevel: text("class_level").notNull(),
  childPayment: integer("child_payment").notNull().default(0),
  isPaid: boolean("is_paid").notNull().default(false),
  hasParent: boolean("has_parent").notNull().default(false),
  parentName: text("parent_name"),
  parentPayment: integer("parent_payment").default(0),
});

export const servants = pgTable("servants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  servantName: text("servant_name").notNull(),
  payment: integer("payment").notNull().default(0),
  isPaid: boolean("is_paid").notNull().default(false),
});

export const insertChildSchema = createInsertSchema(children).omit({
  id: true,
}).extend({
  childName: z.string().min(1, "اسم الطفل مطلوب"),
  classLevel: z.enum(["ثانية", "ثالثة ورابعة", "خامسة وسادسة"], {
    errorMap: () => ({ message: "يرجى اختيار الفصل" })
  }),
  childPayment: z.number().min(0, "المبلغ يجب أن يكون رقم موجب"),
  isPaid: z.boolean(),
  hasParent: z.boolean(),
  parentName: z.string().optional(),
  parentPayment: z.number().min(0).optional(),
});

export const insertServantSchema = createInsertSchema(servants).omit({
  id: true,
}).extend({
  servantName: z.string().min(1, "اسم الخادم مطلوب"),
  payment: z.number().min(0, "المبلغ يجب أن يكون رقم موجب"),
  isPaid: z.boolean(),
});

export type InsertChild = z.infer<typeof insertChildSchema>;
export type Child = typeof children.$inferSelect;
export type InsertServant = z.infer<typeof insertServantSchema>;
export type Servant = typeof servants.$inferSelect;
