import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import { cardsTable, decksTable } from "./db/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  const deck: typeof decksTable.$inferInsert = {
    userId: "user_example_clerk_id",
    title: "Indonesian Vocabulary",
    description: "English to Indonesian flashcards",
  };

  const [createdDeck] = await db.insert(decksTable).values(deck).returning();
  console.log("New deck created!", createdDeck);

  const card: typeof cardsTable.$inferInsert = {
    deckId: createdDeck.id,
    front: "Dog",
    back: "Anjing",
  };

  await db.insert(cardsTable).values(card);
  console.log("New card created!");

  const decks = await db.select().from(decksTable);
  console.log("Getting all decks from the database: ", decks);

  const cards = await db
    .select()
    .from(cardsTable)
    .where(eq(cardsTable.deckId, createdDeck.id));
  console.log("Getting cards for deck: ", cards);

  await db.delete(decksTable).where(eq(decksTable.id, createdDeck.id));
  console.log("Deck (and its cards) deleted!");
}

main();
