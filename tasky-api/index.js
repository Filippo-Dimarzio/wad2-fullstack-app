import dotenv from 'dotenv';
import express from 'express';
import tasksRouter from './api/tasks';
import usersRouter from './api/users';
import './db';
import cors from 'cors';
import authenticate from './authenticate';
import placesRouter from './api/places';



dotenv.config();

const errHandler = (err, req, res, next) => {
  
  if(process.env.NODE_ENV === 'production') {
    return res.status(500).send(`Something went wrong!`);
  }
  res.status(500).send(`You caught the error. Here's the details: ${err.stack} `);
};


const app = express();

const port = process.env.PORT;

app.use(express.json());
app.use(express.static('public'));
app.use(cors());

app.use('/api/tasks', authenticate, tasksRouter);
app.use('/api/users', usersRouter);
app.use('/api/places', authenticate, placesRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});
