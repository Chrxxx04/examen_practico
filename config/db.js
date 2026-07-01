const mongoose = require('mongoose');

const conectarDB = async () => {
    try {
        // Conexión directa a tu MongoDB Atlas en internet
        await mongoose.connect('mongodb+srv://chrstian:wUoBGQHC6AZ1ncx2@cluster0.wjuwkob.mongodb.net/examenDB?retryWrites=true&w=majority');
        console.log('✅ Conexión exitosa a MongoDB Atlas en Internet');
    } catch (error) {
        console.error('❌ Error al conectar a la base de datos:', error.message);
        process.exit(1); 
    }
};

module.exports = conectarDB;