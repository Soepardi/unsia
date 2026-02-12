/**
 * Migration Script: Add Resolution Proof Fields to Reports Table
 * 
 * This script adds three new columns to the Reports table:
 * - resolution_image_url: stores the path to the resolution proof image
 * - resolved_at: timestamp when the report was resolved
 * - resolved_by: UUID of the staff member who resolved the report
 * 
 * Run this script once to update your database schema.
 */

const { sequelize } = require('../config/db');
const { DataTypes } = require('sequelize');

async function addResolutionFields() {
    const queryInterface = sequelize.getQueryInterface();

    try {
        console.log('Starting migration: Adding resolution proof fields to Reports table...');

        // Add resolution_image_url column
        await queryInterface.addColumn('Reports', 'resolution_image_url', {
            type: DataTypes.STRING,
            allowNull: true,
        });
        console.log('✓ Added resolution_image_url column');

        // Add resolved_at column
        await queryInterface.addColumn('Reports', 'resolved_at', {
            type: DataTypes.DATE,
            allowNull: true,
        });
        console.log('✓ Added resolved_at column');

        // Add resolved_by column
        await queryInterface.addColumn('Reports', 'resolved_by', {
            type: DataTypes.UUID,
            allowNull: true,
        });
        console.log('✓ Added resolved_by column');

        console.log('Migration completed successfully! ✅');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

// Run the migration
addResolutionFields();
