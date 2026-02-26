const { fetchUserFromDB } = require("../utils/asyncUtils");

const getUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await fetchUserFromDB(userId);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error("Error fetching user:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  getUser,
};

