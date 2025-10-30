module.exports = (sequelize, DataTypes) => {
    const PurchaseInfo = sequelize.define("PurchaseInfo", {
        purchase_price: {
            type: DataTypes.DECIMAL(9, 2),
            allowNull: false
        },
        purchase_count: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    })
    PurchaseInfo.associate = (models) => {
        PurchaseInfo.belongsTo(models.Movie);
        PurchaseInfo.belongsTo(models.Purchase);
    };
    return PurchaseInfo
}