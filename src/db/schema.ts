import { defineRelations } from "drizzle-orm";
import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const decksTable = pgTable("decks", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar({ length: 255 }).notNull(),
  title: varchar({ length: 255 }).notNull(),
  description: text(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const cardsTable = pgTable("cards", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  deckId: integer()
    .notNull()
    .references(() => decksTable.id, { onDelete: "cascade" }),
  front: text().notNull(),
  back: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const relations = defineRelations({ decksTable, cardsTable }, (r) => ({
  decksTable: {
    cards: r.many.cardsTable(),
  },
  cardsTable: {
    deck: r.one.decksTable({
      from: r.cardsTable.deckId,
      to: r.decksTable.id,
    }),
  },
}));
