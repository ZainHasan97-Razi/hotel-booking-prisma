import { ARequest } from "types/auth.request.type";
import { Response } from 'express';
import prisma from "../database"

export const register = async (req: ARequest, res: Response) => {
  try {
    const { email, password, name } = req.body;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // In a real app, HASH the password here with bcrypt!
    // const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await prisma.user.create({
      data: {
        email,
        password, // Remember: Store the hashed password, not the plain text!
        name,
      },
    });

    // In a real app, you would generate a JWT token here and send it back
    res.status(201).json({ message: 'User created', userId: newUser.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'User registration failed' });
  }
} 

export const login = async (req: ARequest, res: Response) => {
  try {
    const { email, password } = req.body;

    // In a real app, you would check the password here with bcrypt!
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // In a real app, you would generate a JWT token here and send it back
    res.json({ message: 'Logged in', userId: user.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Login failed' });
  }
}

