require("dotenv").config();
require("./config/db");
const app = require("./app");
app.use("/api/admin/users", require("./routes/adminUserRoutes"));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});