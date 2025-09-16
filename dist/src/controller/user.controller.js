"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserDetails = void 0;
const database_1 = __importDefault(require("../database"));
// export const getUserRewards = async (req: ARequest, res: Response) => {
//   const user = req.user;
//   if (!user) return res.status(401).json('Invalid Request');
//   const rewards = await fetchRewardsByUser(user._id.toString());
//   return res.status(200).json(rewards);
// };
const getUserDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await database_1.default.user.findUnique({
            where: { id: parseInt(id) },
            include: {
                bookings: true,
            },
        });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Something went wrong' });
    }
};
exports.getUserDetails = getUserDetails;
//# sourceMappingURL=user.controller.js.map