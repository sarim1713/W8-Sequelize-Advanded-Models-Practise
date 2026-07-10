export default (sequelize, DataTypes) =>
    sequelize.define('Teacher', {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { notEmpty: true }
        },
        department: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: { notEmpty: true }
        }
    });
