import { DataTypes } from "sequelize";
import { sequelize } from "../data/sequelizeConnection";

export const User = sequelize.define("usuarios", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  usuario: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pass: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  telefono: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  estado: {
    type: DataTypes.TINYINT,
    get() {
      const rawValue = this.getDataValue("estado");
      return rawValue === 1 ? "Activo" : "Inactivo";
    },
    allowNull: true,
    defaultValue: 1,
  },
  borrado: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
});
