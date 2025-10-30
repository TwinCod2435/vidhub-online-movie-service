module.exports = (sequelize, DataTypes) => {
    const RentInfo = sequelize.define("RentInfo", {
        rent_price: {
            type: DataTypes.DECIMAL(9,2),
            allowNull: false
        },
        rent_count: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    })
    RentInfo.associate = (models) => {
        RentInfo.belongsTo(models.Movie);
        RentInfo.belongsTo(models.Rental);
    };
    return RentInfo
}