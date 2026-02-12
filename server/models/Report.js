const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./User');

const Report = sequelize.define('Report', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    image_url: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('Reported', 'In Progress', 'Resolved', 'Pending'),
        defaultValue: 'Reported',
    },
    resolution_image_url: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    resolved_at: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    resolved_by: {
        type: DataTypes.UUID,
        allowNull: true,
    },
}, {
    timestamps: true,
});

// Associations
User.hasMany(Report, { foreignKey: 'reporter_id' });
Report.belongsTo(User, { foreignKey: 'reporter_id' });

module.exports = Report;
