const {
  getOpeningHoursFromDB,
  updateOpeningHoursInDB,
} = require("../models/settingsModel");

const getOpeningHours = async (req, res) => {
  try {
    const data = await getOpeningHoursFromDB();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateOpeningHours = async (req, res) => {
  try {
    const { openingTime, closingTime } = req.body;

    await updateOpeningHoursInDB(openingTime, closingTime);

    res.json({ message: "Opening hours updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getOpeningHours,
  updateOpeningHours,
};