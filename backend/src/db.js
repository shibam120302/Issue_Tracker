const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

// Use a SQLite file in the backend folder by default
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'data.sqlite'),
  logging: false
});

// User model (keep _id to match existing frontend expectations)
const User = sequelize.define(
  'User',
  {
    _id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    tableName: 'users',
    timestamps: true
  }
);

// Issue model with JSON activity log
const Issue = sequelize.define(
  'Issue',
  {
    _id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Open'
    },
    priority: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'Medium'
    },
    reporter: {
      // FK to User._id
      type: DataTypes.INTEGER,
      allowNull: false
    },
    assignee: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    estimateHours: {
      type: DataTypes.FLOAT
    },
    spentHours: {
      type: DataTypes.FLOAT,
      defaultValue: 0
    },
    activity: {
      // Array of activity objects; stored as JSON in SQLite
      type: DataTypes.JSON,
      defaultValue: []
    }
  },
  {
    tableName: 'issues',
    timestamps: true
  }
);

// Associations for eager loading reporter / assignee
Issue.belongsTo(User, { as: 'reporterUser', foreignKey: 'reporter' });
Issue.belongsTo(User, { as: 'assigneeUser', foreignKey: 'assignee' });

module.exports = {
  sequelize,
  User,
  Issue
};


