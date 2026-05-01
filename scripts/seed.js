const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/library';
const client = new MongoClient(uri);

const dummyBooks = [
  {
    title: 'The Silent Echo',
    author: 'Emily Carter',
    description: 'A thrilling mystery about a detective who uncovers secrets in a small town.',
    category: 'Story',
    available_quantity: 5,
    image_url: 'https://picsum.photos/seed/book1/400/600',
  },
  {
    title: 'Digital Revolution',
    author: 'Mark Thompson',
    description: 'An in-depth look at how technology is reshaping our world.',
    category: 'Tech',
    available_quantity: 3,
    image_url: 'https://picsum.photos/seed/book2/400/600',
  },
  {
    title: 'Quantum Realms',
    author: 'Sarah Chen',
    description: 'Explore the fascinating world of quantum physics and its applications.',
    category: 'Science',
    available_quantity: 4,
    image_url: 'https://picsum.photos/seed/book3/400/600',
  },
  {
    title: 'The Lost Kingdom',
    author: 'James Patterson',
    description: 'An epic tale of adventure and discovery in uncharted lands.',
    category: 'Story',
    available_quantity: 6,
    image_url: 'https://picsum.photos/seed/book4/400/600',
  },
  {
    title: 'AI and the Future',
    author: 'Alex Johnson',
    description: 'Understanding artificial intelligence and its impact on society.',
    category: 'Tech',
    available_quantity: 2,
    image_url: 'https://picsum.photos/seed/book5/400/600',
  },
  {
    title: 'The Universe Explained',
    author: 'Neil deGrasse',
    description: 'A comprehensive guide to understanding our universe.',
    category: 'Science',
    available_quantity: 7,
    image_url: 'https://picsum.photos/seed/book6/400/600',
  },
  {
    title: 'Whispers in the Dark',
    author: 'Maria Lopez',
    description: 'A spine-chilling horror story that will keep you up at night.',
    category: 'Story',
    available_quantity: 3,
    image_url: 'https://picsum.photos/seed/book7/400/600',
  },
  {
    title: 'Web Development 2026',
    author: 'Chris Anderson',
    description: 'Learn the latest trends and tools in modern web development.',
    category: 'Tech',
    available_quantity: 5,
    image_url: 'https://picsum.photos/seed/book8/400/600',
  },
  {
    title: 'Biology Simplified',
    author: 'Rachel Green',
    description: 'A beginner-friendly approach to understanding biological concepts.',
    category: 'Science',
    available_quantity: 4,
    image_url: 'https://picsum.photos/seed/book9/400/600',
  },
  {
    title: 'The Time Traveler',
    author: 'David Mitchell',
    description: 'A sci-fi novel about a man who discovers time travel.',
    category: 'Story',
    available_quantity: 8,
    image_url: 'https://picsum.photos/seed/book10/400/600',
  },
  {
    title: 'Blockchain Basics',
    author: 'Satoshi Nakamoto',
    description: 'Understanding the technology behind cryptocurrencies.',
    category: 'Tech',
    available_quantity: 3,
    image_url: 'https://picsum.photos/seed/book11/400/600',
  },
  {
    title: 'Climate Change 101',
    author: 'Greta Thunberg',
    description: 'Essential knowledge about climate change and what we can do.',
    category: 'Science',
    available_quantity: 6,
    image_url: 'https://picsum.photos/seed/book12/400/600',
  },
];

async function seed() {
  try {
    await client.connect();
    const db = client.db('library');
    const collection = db.collection('books');
    
    const count = await collection.countDocuments();
    if (count === 0) {
      await collection.insertMany(dummyBooks);
      console.log('12 dummy books inserted successfully!');
    } else {
      console.log('Books already exist in database');
    }
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

seed().catch(console.dir);