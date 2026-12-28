import express from 'express';
import { bookingsController } from './controllers/bookings.controller';
import { usersController } from './controllers/users.controller';
import { roomsController } from './controllers/rooms.controller';

const app = express();

app.use(express.json());

app.use('/bookings', bookingsController);
app.use('/users', usersController);
app.use('/rooms', roomsController);

export default app;
