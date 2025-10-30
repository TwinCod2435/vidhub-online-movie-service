module.exports = (sequelize, DataTypes) => {
  const Movie = sequelize.define("Movie", {
    mov_year: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    mov_price: {
      type: DataTypes.DECIMAL(9, 2),
      allowNull: false,
    },
    mov_rentalPrice: {
      type: DataTypes.DECIMAL(9, 2),
      allowNull: false,
    },
    mov_title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Movie.associate = (models) => {
    Movie.hasMany(models.PurchaseInfo);
    Movie.hasMany(models.RentInfo);
  };
  return Movie;
};
