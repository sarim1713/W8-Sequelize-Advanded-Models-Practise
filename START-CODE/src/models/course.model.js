export default (sequelize, DataTypes) =>
    sequelize.define('Course', {
        title: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { notEmpty: true }
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { notEmpty: true }
        }
    });
