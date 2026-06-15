import { Router, Request, Response } from 'express';
import Enquiry from '../models/Enquiry';

const router = Router();

// POST Route to handle form submission
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone } = req.body;

    // validations
    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'All fields (Name, Email, Phone) are required'
      });
    }

    // saving data directly
    const enquiry = new Enquiry({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim()
    });

    await enquiry.save();

    // Success response
    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully!',
      data: enquiry
    });

  } catch (error) {
    console.error('Error processing enquiry:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;