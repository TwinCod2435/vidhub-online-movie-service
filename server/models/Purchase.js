module.exports = (sequelize, DataTypes) => {
  const Purchase = sequelize.define("Purchase", {
    pDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  });
  Purchase.associate = (models) => {
    Purchase.hasMany(models.PurchaseInfo);
    Purchase.belongsTo(models.Customer);
  };
  return Purchase;
};
