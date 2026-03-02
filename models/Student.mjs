import {Model,DataTypes} from 'sequielize'

import db from './../drivers/database.mjs'

class Student extends Model{}

Student.ini({
  id : {
    type : DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name : {
    type: DataTypes.STRING,
    allowNull: false,
  }
},{db,modelName:'student'})

sequelize.sync()

export default Student