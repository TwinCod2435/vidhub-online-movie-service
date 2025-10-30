module.exports = (sequelize, DataTypes) => {
    const Rental = sequelize.define("Rental", {
        rent_date: {
            type: DataTypes.DATE,
            allowNull: false
        },
        return_date: {
            type: DataTypes.DATE,
            allowNull: false
        }
    })
    Rental.associate = (models) => {
        Rental.hasMany(models.RentInfo);
        Rental.belongsTo(models.Customer);
    };
    return Rental
}