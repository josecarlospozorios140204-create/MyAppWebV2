import { Sequelize } from 'sequelize';

const db = new Sequelize('miappdb', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

export default db;
