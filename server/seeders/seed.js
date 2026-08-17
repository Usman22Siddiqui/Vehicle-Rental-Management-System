const bcrypt = require('bcryptjs');
const { User, Category, Vehicle } = require('../models');

async function seed() {
  try {
    // Check if already seeded
    const adminExists = await User.findOne({ where: { email: 'admin@rental.com' } });
    if (adminExists) {
      console.log('📦 Database already seeded');
      return;
    }

    console.log('🌱 Seeding database...');

    // Create Admin user
    const adminHash = await bcrypt.hash('Admin@123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@rental.com',
      passwordHash: adminHash,
      role: 'admin',
    });

    // Create Manager users
    const managerHash = await bcrypt.hash('Manager@123', 10);
    const manager1 = await User.create({
      name: 'John Fleet',
      email: 'john@rental.com',
      passwordHash: managerHash,
      role: 'manager',
    });

    const manager2 = await User.create({
      name: 'Sarah Motors',
      email: 'sarah@rental.com',
      passwordHash: managerHash,
      role: 'manager',
    });

    // Create Customer user
    const customerHash = await bcrypt.hash('Customer@123', 10);
    const customer = await User.create({
      name: 'Mike Customer',
      email: 'mike@rental.com',
      passwordHash: customerHash,
      role: 'customer',
    });

    // Create Categories
    const categories = await Promise.all([
      Category.create({ name: 'SUV' }),
      Category.create({ name: 'Sedan' }),
      Category.create({ name: 'Hatchback' }),
      Category.create({ name: 'Luxury' }),
      Category.create({ name: 'Sports' }),
      Category.create({ name: 'Electric' }),
    ]);

    // Create sample Vehicles
    const vehicles = [
      { name: 'Toyota RAV4 Adventure', brand: 'Toyota', model: 'RAV4', year: 2024, categoryId: categories[0].id, transmission: 'automatic', fuelType: 'hybrid', dailyPrice: 85.00, description: 'A versatile SUV perfect for both city driving and off-road adventures. Features advanced safety systems, spacious interior, and excellent fuel efficiency.', managerId: manager1.id },
      { name: 'BMW 5 Series Executive', brand: 'BMW', model: '530i', year: 2024, categoryId: categories[1].id, transmission: 'automatic', fuelType: 'petrol', dailyPrice: 120.00, description: 'Luxury sedan combining powerful performance with elegant design. Premium leather interior, cutting-edge technology, and a smooth, refined ride.', managerId: manager1.id },
      { name: 'Volkswagen Golf GTI', brand: 'Volkswagen', model: 'Golf GTI', year: 2023, categoryId: categories[2].id, transmission: 'manual', fuelType: 'petrol', dailyPrice: 65.00, description: 'The iconic hot hatchback delivering thrilling performance in a practical package. Turbocharged engine, sport-tuned suspension, and premium features.', managerId: manager1.id },
      { name: 'Mercedes-Benz S-Class', brand: 'Mercedes-Benz', model: 'S 500', year: 2024, categoryId: categories[3].id, transmission: 'automatic', fuelType: 'petrol', dailyPrice: 250.00, description: 'The pinnacle of automotive luxury. Featuring the latest in comfort, technology, and refinement. An unparalleled driving experience.', managerId: manager2.id },
      { name: 'Porsche 911 Carrera', brand: 'Porsche', model: '911 Carrera', year: 2024, categoryId: categories[4].id, transmission: 'automatic', fuelType: 'petrol', dailyPrice: 350.00, description: 'The legendary sports car that needs no introduction. Breathtaking performance, precision handling, and timeless design.', managerId: manager2.id },
      { name: 'Tesla Model 3 Long Range', brand: 'Tesla', model: 'Model 3', year: 2024, categoryId: categories[5].id, transmission: 'automatic', fuelType: 'electric', dailyPrice: 95.00, description: 'Leading the electric revolution with impressive range, instant acceleration, and autonomous driving capabilities. Zero emissions, maximum thrill.', managerId: manager2.id },
      { name: 'Ford Mustang GT', brand: 'Ford', model: 'Mustang GT', year: 2024, categoryId: categories[4].id, transmission: 'manual', fuelType: 'petrol', dailyPrice: 180.00, description: 'American muscle at its finest. 5.0L V8 power, aggressive styling, and an exhaust note that turns heads everywhere.', managerId: manager1.id },
      { name: 'Audi Q7 Premium', brand: 'Audi', model: 'Q7', year: 2024, categoryId: categories[0].id, transmission: 'automatic', fuelType: 'diesel', dailyPrice: 150.00, description: 'A premium three-row SUV that combines spaciousness with sophistication. Virtual cockpit, quattro all-wheel drive, and luxurious comfort.', managerId: manager2.id },
      { name: 'Honda Civic Sport', brand: 'Honda', model: 'Civic', year: 2023, categoryId: categories[1].id, transmission: 'automatic', fuelType: 'petrol', dailyPrice: 55.00, description: 'The reliable daily driver with sporty appeal. Excellent fuel economy, Honda Sensing safety suite, and a comfortable, well-built interior.', managerId: manager1.id },
      { name: 'Hyundai Ioniq 5', brand: 'Hyundai', model: 'Ioniq 5', year: 2024, categoryId: categories[5].id, transmission: 'automatic', fuelType: 'electric', dailyPrice: 110.00, description: 'Award-winning electric crossover with retro-futuristic design. Ultra-fast charging, spacious interior with sustainable materials, and impressive range.', managerId: manager2.id },
      { name: 'Range Rover Sport', brand: 'Land Rover', model: 'Range Rover Sport', year: 2024, categoryId: categories[3].id, transmission: 'automatic', fuelType: 'diesel', dailyPrice: 280.00, description: 'Where luxury meets capability. Commanding presence, refined interior, and go-anywhere ability make this the ultimate luxury SUV.', managerId: manager1.id },
      { name: 'Mazda MX-5 Miata', brand: 'Mazda', model: 'MX-5', year: 2024, categoryId: categories[4].id, transmission: 'manual', fuelType: 'petrol', dailyPrice: 90.00, description: 'The worlds best-selling roadster. Pure driving joy, lightweight agility, and open-top freedom. Every drive becomes an event.', managerId: manager2.id },
    ];

    await Vehicle.bulkCreate(vehicles);

    console.log('✅ Database seeded successfully');
    console.log('   Admin:    admin@rental.com / Admin@123');
    console.log('   Manager:  john@rental.com / Manager@123');
    console.log('   Manager:  sarah@rental.com / Manager@123');
    console.log('   Customer: mike@rental.com / Customer@123');
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
  }
}

module.exports = { seed };
