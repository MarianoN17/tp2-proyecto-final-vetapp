import mongoose from 'mongoose'
import config from '../config.js'

class CnxMongoDB {
    static db = null
    static connectionOK = false

    static conectar = async () => {
        try {
            console.log('Conectando a la base de datos...')
            await mongoose.connect(config.STRCNX, { dbName: config.BASE })
            console.log('Base de datos conectada!')
            CnxMongoDB.db = mongoose.connection
            CnxMongoDB.connectionOK = true
        }
        catch (error) {
            console.log(`Error en conexión de base de datos: ${error.message}`)
        }
    }
}

export default CnxMongoDB