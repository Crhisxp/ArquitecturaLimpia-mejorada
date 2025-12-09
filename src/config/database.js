const mongoose = require('mongoose');
const config = require('./config');

async function conectarBD() {
  if (!config.USAR_MONGODB) {
    console.log('✅ Usando repositorios en MEMORIA (desarrollo)');
    return;
  }

  try {
    console.log('🔄 Conectando a MongoDB Atlas...');
    
    await mongoose.connect(config.MONGODB_URI, {
      // Opciones recomendadas
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ Conectado exitosamente a MongoDB Atlas');
    console.log(`📊 Base de datos: ${mongoose.connection.name}`);
    
    // Manejo de eventos de conexión
    mongoose.connection.on('error', (err) => {
      console.error('❌ Error de conexión con MongoDB:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('⚠️ Desconectado de MongoDB');
    });
    
  } catch (error) {
    console.error('❌ Error conectando a MongoDB Atlas:', error.message);
    console.error('💡 Verifica tu connection string y que tu IP esté permitida en Atlas');
    process.exit(1);
  }
}

// Función para cerrar la conexión de forma limpia
async function desconectarBD() {
  if (config.USAR_MONGODB) {
    await mongoose.connection.close();
    console.log('🔌 Conexión a MongoDB cerrada');
  }
}

module.exports = { conectarBD, desconectarBD };
