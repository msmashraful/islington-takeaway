const { getOpeningHoursFromDB } = require("../models/settingsModel");

const isRestaurantOpenUK = async () => {
  const settings = await getOpeningHoursFromDB();

  const nowUK = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Europe/London" })
  );

  const [openHour, openMin] = settings.opening_time.split(":").map(Number);
  const [closeHour, closeMin] = settings.closing_time.split(":").map(Number);

  const currentMinutes = nowUK.getHours() * 60 + nowUK.getMinutes();
  const openMinutes = openHour * 60 + openMin;
  const closeMinutes = closeHour * 60 + closeMin;

  return currentMinutes >= openMinutes && currentMinutes <= closeMinutes;
};

module.exports = { isRestaurantOpenUK };