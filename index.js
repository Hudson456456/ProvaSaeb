const express = require('express');
const almoxarifadoRoutes = require('./routes/almoxarifado');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', almoxarifadoRoutes);

app.listen(3000, () => {
  console.log();
});