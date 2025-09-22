const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const eventsRouter = require('./routes/events');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/events', eventsRouter);

// Basic health route
app.get('/', (req, res) => {
  res.send({status: 'EventHub API running'});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`EventHub API listening on port ${PORT}`);
});
