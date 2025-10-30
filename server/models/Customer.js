module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define("Customer", {
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Customer.associate = (models) => {
    Customer.hasMany(models.Purchase);
    Customer.hasMany(models.Rental);
  };
  return Customer;
};
