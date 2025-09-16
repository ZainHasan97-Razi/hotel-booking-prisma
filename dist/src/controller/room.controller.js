"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.availableRooms = void 0;
const database_1 = __importDefault(require("../database"));
// export const getUserRewards = async (req: ARequest, res: Response) => {
//   const user = req.user;
//   if (!user) return res.status(401).json('Invalid Request');
//   const rewards = await fetchRewardsByUser(user._id.toString());
//   return res.status(200).json(rewards);
// };
const availableRooms = async (req, res) => {
    try {
        const { checkIn, checkOut, type } = req.query;
        // Validate input dates
        if (!checkIn || !checkOut) {
            return res.status(400).json({ error: 'Check-in and check-out dates are required' });
        }
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        // Find all rooms of a specific type (if filter provided)
        const whereClause = {
            isAvailable: true, // Only look for rooms marked available by admin
        };
        if (type) {
            whereClause.type = type;
        }
        const allRooms = await database_1.default.room.findMany({
            where: whereClause,
        });
        // Find rooms that are already booked for the requested dates
        const bookedRooms = await database_1.default.booking.findMany({
            where: {
                OR: [
                    // Existing booking starts before requested checkout AND ends after requested checkin
                    {
                        checkIn: { lte: checkOutDate },
                        checkOut: { gte: checkInDate },
                    },
                ],
                // Don't include cancelled bookings
                status: { not: 'CANCELLED' },
            },
            select: {
                roomId: true,
            },
        });
        // Extract IDs of booked rooms
        const bookedRoomIds = bookedRooms.map(booking => booking.roomId);
        // Filter out the booked rooms from all rooms
        const availableRooms = allRooms.filter(room => !bookedRoomIds.includes(room.id));
        res.json(availableRooms);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Something went wrong' });
    }
};
exports.availableRooms = availableRooms;
//# sourceMappingURL=room.controller.js.map