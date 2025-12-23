// Note: On Heroku, environment variables are set directly, no need for dotenv
// Verify DATABASE_URL is available
if (!process.env.DATABASE_URL) {
  console.error('ERROR: DATABASE_URL environment variable is not set!');
  console.error('Make sure you have a Heroku Postgres addon installed.');
  process.exit(1);
}

console.log('DATABASE_URL is set, connecting to:', process.env.DATABASE_URL.replace(/:[^:@]+@/, ':****@'));

const { db, seats, stateCategories, stateCategoryMemberships } = require('./db/index');

async function setup() {
  try {
    console.log('Starting database setup...');
    
    // 1. Seed seats
    const eventIds = ['season', 'packageA', 'packageB', 'event1', 'event2', 'event3'];
    const sections = ['101', '102', '103', '104'];
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const seatNumbers = [1, 2, 3, 4, 5];
    
    const getTicketType = (section) => {
      return ['101', '102'].includes(section) ? 'Top' : 'Bottom ';
    };
    
    // Clear existing seats
    await db.delete(seats);
    console.log('Cleared existing seats');
    
    const seatsToInsert = [];
    for (const eventId of eventIds) {
      for (const section of sections) {
        const ticketType = getTicketType(section);
        for (const row of rows) {
          for (const seat of seatNumbers) {
            seatsToInsert.push({
              eventId,
              ticketType,
              section,
              row,
              seat,
              seatingType: 'Row',
              directHoldName: null,
              killName: null,
              notForSale: false,
              seatsIoStatus: 'free',
              isResale: false,
              isReservation: false,
            });
          }
        }
      }
    }
    
    // Insert seats in batches
    const batchSize = 100;
    for (let i = 0; i < seatsToInsert.length; i += batchSize) {
      const batch = seatsToInsert.slice(i, i + batchSize);
      await db.insert(seats).values(batch);
    }
    console.log(`Seeded ${seatsToInsert.length} seats`);
    
    // 2. Initialize default state category if it doesn't exist
    const existingCategories = await db.select().from(stateCategories);
    if (existingCategories.length === 0) {
      const [allCategory] = await db.insert(stateCategories).values({
        name: 'All',
        displayOrder: 0,
      }).returning();
      
      const allStates = ['Open', 'In Cart', 'Sold', 'Reserved', 'Resold', 'Resale Listed'];
      const memberships = allStates.map(stateName => ({
        categoryId: allCategory.id,
        stateName,
      }));
      
      await db.insert(stateCategoryMemberships).values(memberships);
      console.log('Initialized default state category');
    } else {
      console.log('State categories already exist, skipping initialization');
    }
    
    console.log('Database setup complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error setting up database:', error);
    process.exit(1);
  }
}

setup();

