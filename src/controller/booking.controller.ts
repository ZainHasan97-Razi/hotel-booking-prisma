import { ARequest } from "types/auth.request.type";
import { Response } from 'express';
import prisma from "../database"

export const createBooking = async (req: ARequest, res: Response) => {
  try {
    const { checkIn, checkOut, roomId, userId, guestCount } = req.body;

    // 1. Validate room availability again (important!)
    // ... (You would repeat the availability check logic here)

    // 2. Calculate total price
    const room = await prisma.room.findUnique({ where: { id: roomId } });
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    const nights = Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * room.pricePerNight;

    // 3. Create the booking in the database
    const booking = await prisma.booking.create({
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
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
}

export const getBookingsByUser = async (req: ARequest, res: Response) => {
  const { userId } = req.params;
  const bookings = await prisma.booking.findMany({
    where: { userId: parseInt(userId) },
    include: { room: true }, // Include room details
    orderBy: { createdAt: 'desc' },
  });
  res.json(bookings);
}

export const confirmBooking = async (req: ARequest, res: Response) => {
  // In a real app, you would check if the user making the request is an ADMIN here
  const { id } = req.params;
  const updatedBooking = await prisma.booking.update({
    where: { id: parseInt(id) },
    data: { status: 'CONFIRMED' },
  });
  res.json(updatedBooking);
}
