
const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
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
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // 5. Store the user ID in the request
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
