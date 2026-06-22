import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { connectDatabase, disconnectDatabase } from '../src/config/db.js';
import { User } from '../src/models/User.js';
import { Post } from '../src/models/Post.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

// shared password for every seeded account so you can log in as them
const SEED_PASSWORD = 'museum123';

async function loadStories() {
  const raw = await readFile(join(__dirname, 'seed_stories.json'), 'utf-8');
  return JSON.parse(raw);
}

async function ensureAuthors(names) {
  const passwordHash = await User.hashPassword(SEED_PASSWORD);
  const byName = new Map();

  for (const name of names) {
    const email = `${name.toLowerCase()}@museum.example`;
    const user = await User.findOneAndUpdate(
      { email },
      { $setOnInsert: { displayName: name, email, passwordHash } },
      { new: true, upsert: true }
    );
    byName.set(name, user);
  }

  return byName;
}

async function run() {
  await connectDatabase();
  console.log('Connected. Seeding the collection...');

  const stories = await loadStories();
  const authorNames = [...new Set(stories.map((s) => s.authorName))];
  const authors = await ensureAuthors(authorNames);

  // wipe existing seeded posts to keep this idempotent
  await Post.deleteMany({ author: { $in: [...authors.values()].map((u) => u.id) } });

  const docs = stories.map(({ authorName, ...post }) => ({
    ...post,
    author: authors.get(authorName).id,
  }));

  const created = await Post.insertMany(docs);

  console.log(`Seeded ${authors.size} authors and ${created.length} posts.`);
  console.log(`All seed accounts use the password: ${SEED_PASSWORD}`);
  console.log('Example login: maya@museum.example');

  await disconnectDatabase();
}

run().catch(async (error) => {
  console.error('Seeding failed:', error);
  await disconnectDatabase();
  process.exit(1);
});
