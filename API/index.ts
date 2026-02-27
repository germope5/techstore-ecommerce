import express, { Request, Response } from 'express';
import cors from 'cors';
import { appConfig } from '../config/app-config';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Main health check / root route
app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        message: "Shopping Cart Backend Running",
        status: 200,
        environment: appConfig.server.nodeEnv
    });
});

let port = Number(appConfig.server.port || 3333);

const server = app.listen(port, () => {
    console.log(`\n🚀 Express Server running at http://localhost:${port}/`);
    console.log(`🌍 Environment: ${appConfig.server.nodeEnv}`);
});

server.on('error', (e: any) => {
    if (e.code === 'EADDRINUSE') {
        console.log(`⚠️ Puerto ${port} en uso, intentando con el puerto ${port + 1}...`);
        port++;
        server.listen(port);
    } else {
        console.error('Error en el servidor:', e);
    }
});
