const roleMiddleware = (role) => {
    return (req, res, next) => {
        // check req.user.role against role
       if (req.user.role !== role) {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }
        next();
    }
}
module.exports = roleMiddleware;