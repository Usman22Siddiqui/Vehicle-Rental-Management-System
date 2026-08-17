require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Sync database (for dev — use migrations in production)
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced successfully');

    // Run seeder on first start
    const { seed } = require('./seeders/seed');
    await seed();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📚 API available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
