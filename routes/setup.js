const express = require('express');
const router = express.Router();
const { db, seats, stateCategories, stateCategoryMemberships } = require('../db/index');

// Setup endpoint to seed database (both GET and POST for convenience)
async function setupDatabase(req, res) {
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
    }
    
    res.json({ 
      success: true, 
      message: 'Database setup complete',
      seatsSeeded: seatsToInsert.length
    });
  } catch (error) {
    console.error('Error setting up database:', error);
    res.status(500).json({ error: 'Failed to setup database', details: error.message });
  }
}

router.post('/setup', setupDatabase);
router.get('/setup', setupDatabase);

module.exports = router;

