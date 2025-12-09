require('dotenv').config();

module.exports = {
  // Servidor
  PORT: process.env.PORT || 3001,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'clave_secreta_cambiar_en_produccion',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '24h',
  
  // MongoDB
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/tareas_db',
  USAR_MONGODB: process.env.USAR_MONGODB === 'true',
  
  // Seguridad
  BCRYPT_ROUNDS: 10
};
