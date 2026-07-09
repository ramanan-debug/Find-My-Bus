const prisma = require("../prisma/prismaClient");

const adminMiddleware = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.user.id,
      },
    });

    if (!user || user.role !== "ADMIN") {
      return res.status(403).json({
        message: "Admin access required",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = adminMiddleware;