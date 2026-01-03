// Sample cities data
export const sampleCities = [
  {
    id: '1',
    name: 'Paris',
    country: 'France',
    continent: 'Europe',
    costIndex: 85,
    popularity: 95,
    description: 'The City of Light, famous for the Eiffel Tower, Louvre Museum, and charming cafes.',
    image: '🗼'
  },
  {
    id: '2',
    name: 'Tokyo',
    country: 'Japan',
    continent: 'Asia',
    costIndex: 90,
    popularity: 92,
    description: 'A vibrant metropolis blending traditional temples with futuristic technology.',
    image: '🏯'
  },
  {
    id: '3',
    name: 'New York',
    country: 'USA',
    continent: 'North America',
    costIndex: 95,
    popularity: 98,
    description: 'The Big Apple - home to Times Square, Central Park, and iconic skyline.',
    image: '🗽'
  },
  {
    id: '4',
    name: 'London',
    country: 'UK',
    continent: 'Europe',
    costIndex: 88,
    popularity: 94,
    description: 'Historic capital with royal palaces, world-class museums, and rich culture.',
    image: '🎩'
  },
  {
    id: '5',
    name: 'Barcelona',
    country: 'Spain',
    continent: 'Europe',
    costIndex: 70,
    popularity: 88,
    description: 'Stunning architecture, beautiful beaches, and vibrant nightlife.',
    image: '🏰'
  },
  {
    id: '6',
    name: 'Dubai',
    country: 'UAE',
    continent: 'Asia',
    costIndex: 80,
    popularity: 85,
    description: 'Ultra-modern city with luxury shopping, impressive skyscrapers, and desert adventures.',
    image: '🏙️'
  },
  {
    id: '7',
    name: 'Bali',
    country: 'Indonesia',
    continent: 'Asia',
    costIndex: 45,
    popularity: 90,
    description: 'Tropical paradise with beautiful beaches, temples, and rice terraces.',
    image: '🏝️'
  },
  {
    id: '8',
    name: 'Sydney',
    country: 'Australia',
    continent: 'Oceania',
    costIndex: 85,
    popularity: 87,
    description: 'Stunning harbor city with Opera House, beaches, and vibrant culture.',
    image: '🌊'
  },
  {
    id: '9',
    name: 'Rome',
    country: 'Italy',
    continent: 'Europe',
    costIndex: 75,
    popularity: 93,
    description: 'Eternal city with ancient ruins, art, and delicious cuisine.',
    image: '🏛️'
  },
  {
    id: '10',
    name: 'Bangkok',
    country: 'Thailand',
    continent: 'Asia',
    costIndex: 40,
    popularity: 86,
    description: 'Bustling city with ornate temples, street food, and floating markets.',
    image: '🛕'
  }
]

// Sample activities data
export const sampleActivities = [
  // Paris Activities
  { id: 'a1', cityId: '1', name: 'Eiffel Tower Visit', type: 'Sightseeing', cost: 25, duration: 3, description: 'Visit the iconic Eiffel Tower and enjoy panoramic views of Paris.' },
  { id: 'a2', cityId: '1', name: 'Louvre Museum Tour', type: 'Museum', cost: 17, duration: 4, description: 'Explore the world\'s largest art museum and see the Mona Lisa.' },
  { id: 'a3', cityId: '1', name: 'Seine River Cruise', type: 'Tour', cost: 15, duration: 2, description: 'Scenic boat cruise along the Seine River.' },
  { id: 'a4', cityId: '1', name: 'Montmartre Walking Tour', type: 'Tour', cost: 10, duration: 3, description: 'Explore the artistic neighborhood of Montmartre.' },
  { id: 'a5', cityId: '1', name: 'French Cooking Class', type: 'Experience', cost: 80, duration: 4, description: 'Learn to cook classic French dishes.' },
  
  // Tokyo Activities
  { id: 'a6', cityId: '2', name: 'Senso-ji Temple', type: 'Sightseeing', cost: 0, duration: 2, description: 'Visit Tokyo\'s oldest temple in Asakusa.' },
  { id: 'a7', cityId: '2', name: 'Shibuya Crossing', type: 'Sightseeing', cost: 0, duration: 1, description: 'Experience the world\'s busiest pedestrian crossing.' },
  { id: 'a8', cityId: '2', name: 'Tsukiji Fish Market', type: 'Food', cost: 30, duration: 3, description: 'Fresh sushi and seafood at the famous market.' },
  { id: 'a9', cityId: '2', name: 'Tokyo Skytree', type: 'Sightseeing', cost: 20, duration: 2, description: 'Visit the tallest tower in Japan for city views.' },
  { id: 'a10', cityId: '2', name: 'Robot Restaurant Show', type: 'Entertainment', cost: 60, duration: 2, description: 'Unique robot and neon light show experience.' },
  
  // New York Activities
  { id: 'a11', cityId: '3', name: 'Statue of Liberty Tour', type: 'Sightseeing', cost: 25, duration: 4, description: 'Ferry to Liberty Island and visit the iconic statue.' },
  { id: 'a12', cityId: '3', name: 'Central Park Stroll', type: 'Outdoor', cost: 0, duration: 3, description: 'Relax in the heart of Manhattan\'s famous park.' },
  { id: 'a13', cityId: '3', name: 'Broadway Show', type: 'Entertainment', cost: 120, duration: 3, description: 'Experience a world-class Broadway musical.' },
  { id: 'a14', cityId: '3', name: 'Empire State Building', type: 'Sightseeing', cost: 40, duration: 2, description: 'Panoramic views from the 86th floor observatory.' },
  { id: 'a15', cityId: '3', name: 'Brooklyn Bridge Walk', type: 'Outdoor', cost: 0, duration: 2, description: 'Walk across the iconic Brooklyn Bridge.' },
  
  // London Activities
  { id: 'a16', cityId: '4', name: 'British Museum', type: 'Museum', cost: 0, duration: 4, description: 'Free admission to world-renowned artifacts.' },
  { id: 'a17', cityId: '4', name: 'Tower of London', type: 'Sightseeing', cost: 30, duration: 3, description: 'Historic castle and see the Crown Jewels.' },
  { id: 'a18', cityId: '4', name: 'Westminster Abbey', type: 'Sightseeing', cost: 25, duration: 2, description: 'Historic church and royal coronation site.' },
  { id: 'a19', cityId: '4', name: 'Thames River Cruise', type: 'Tour', cost: 20, duration: 2, description: 'Scenic cruise along the River Thames.' },
  { id: 'a20', cityId: '4', name: 'Afternoon Tea', type: 'Food', cost: 50, duration: 2, description: 'Traditional British afternoon tea experience.' },
  
  // Barcelona Activities
  { id: 'a21', cityId: '5', name: 'Sagrada Familia', type: 'Sightseeing', cost: 26, duration: 3, description: 'Gaudi\'s masterpiece basilica.' },
  { id: 'a22', cityId: '5', name: 'Park Guell', type: 'Sightseeing', cost: 10, duration: 2, description: 'Colorful park with Gaudi\'s unique designs.' },
  { id: 'a23', cityId: '5', name: 'Beach Day', type: 'Outdoor', cost: 0, duration: 5, description: 'Relax on Barcelona\'s beautiful beaches.' },
  { id: 'a24', cityId: '5', name: 'Tapas Tour', type: 'Food', cost: 40, duration: 3, description: 'Taste authentic Spanish tapas.' },
  { id: 'a25', cityId: '5', name: 'Gothic Quarter Walk', type: 'Tour', cost: 0, duration: 2, description: 'Explore the historic Gothic Quarter.' },
  
  // Generic activities for other cities
  { id: 'a26', cityId: '6', name: 'Burj Khalifa Visit', type: 'Sightseeing', cost: 45, duration: 2, description: 'Visit the world\'s tallest building.' },
  { id: 'a27', cityId: '7', name: 'Beach Day', type: 'Outdoor', cost: 0, duration: 5, description: 'Relax on beautiful Balinese beaches.' },
  { id: 'a28', cityId: '8', name: 'Sydney Opera House Tour', type: 'Sightseeing', cost: 35, duration: 2, description: 'Guided tour of the iconic Opera House.' },
  { id: 'a29', cityId: '9', name: 'Colosseum Tour', type: 'Sightseeing', cost: 18, duration: 3, description: 'Explore the ancient Roman amphitheater.' },
  { id: 'a30', cityId: '10', name: 'Temple Tour', type: 'Sightseeing', cost: 10, duration: 4, description: 'Visit beautiful Thai temples and palaces.' }
]

