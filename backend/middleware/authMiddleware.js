
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({ message: "JWT_SECRET is not configured" });
    }

    let token;

    // 1. Check whether the Authorization header exists
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        // 2. Extract the token
        token = req.headers.authorization.split(" ")[1];
    }

    // 3. Reject requests without a token
    if (!token) {
        return res.status(401).json({
            message: "Not authorized. No token provided."
        });
    }

    try {
        // 4. Verify the token
        const decoded = jwt.verify(token, secret, { algorithms: ["HS256"] });

        // 5. Store the user ID in the request
        if (typeof decoded.id !== "string" || !decoded.id) {
            return res.status(401).json({ message: "Not authorized. Invalid token." });
        }
        req.userId = decoded.id;

        // 6. Allow the request to continue
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Not authorized. Invalid or expired token."
        });
    }
};

module.exports = protect;
