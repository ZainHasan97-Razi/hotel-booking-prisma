"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmBooking = exports.getBookingsByUser = exports.createBooking = void 0;
const database_1 = __importDefault(require("../database"));
const createBooking = async (req, res) => {
    try {
        const { checkIn, checkOut, roomId, userId, guestCount } = req.body;
        // 1. Validate room availability again (important!)
        // ... (You would repeat the availability check logic here)
        // 2. Calculate total price
        const room = await database_1.default.room.findUnique({ where: { id: roomId } });
        if (!room) {
            return res.status(404).json({ error: 'Room not found' });
        }
        const nights = Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24));
        const totalPrice = nights * room.pricePerNight;
        // 3. Create the booking in the database
        const booking = await database_1.default.booking.create({
            data: {
                checkIn: new Date(checkIn),
                checkOut: new Date(checkOut),
                totalPrice,
                guestCount,
                status: 'PENDING', // Admin must confirm
                user: { connect: { id: userId } },
                room: { connect: { id: roomId } },
            },
            include: {
                room: true, // Return room details in the response
                user: { select: { name: true, email: true } }, // Return only necessary user info
            },
        });
        res.status(201).json(booking);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create booking' });
    }
};
exports.createBooking = createBooking;
const getBookingsByUser = async (req, res) => {
    const { userId } = req.params;
    const bookings = await database_1.default.booking.findMany({
        where: { userId: parseInt(userId) },
        include: { room: true }, // Include room details
        orderBy: { createdAt: 'desc' },
    });
    res.json(bookings);
};
exports.getBookingsByUser = getBookingsByUser;
const confirmBooking = async (req, res) => {
    // In a real app, you would check if the user making the request is an ADMIN here
    const { id } = req.params;
    const updatedBooking = await database_1.default.booking.update({
        where: { id: parseInt(id) },
        data: { status: 'CONFIRMED' },
    });
    res.json(updatedBooking);
};
exports.confirmBooking = confirmBooking;
//# sourceMappingURL=booking.controller.js.map