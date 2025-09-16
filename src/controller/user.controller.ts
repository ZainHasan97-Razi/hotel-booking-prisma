import { ARequest } from "types/auth.request.type";
import { Response } from 'express';
import prisma from "../database"

// export const getUserRewards = async (req: ARequest, res: Response) => {
//   const user = req.user;

//   if (!user) return res.status(401).json('Invalid Request');

//   const rewards = await fetchRewardsByUser(user._id.toString());

//   return res.status(200).json(rewards);
// };

export const getUserDetails = async (req: ARequest, res: Response) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      include: {
        bookings: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
}