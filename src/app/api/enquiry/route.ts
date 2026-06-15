import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Enquiry from '../../../../server/src/models/Enquiry';

const MONGODB_URI = process.env.MONGODB_URI;

async function connectDB() {
  if (mongoose.connection.readyState !== 1 && MONGODB_URI) {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB Connected!');
  }
}

// POST Route to handle form submission
export async function POST(req: NextRequest) {
  try {
    const { name, email, phone } = await req.json();

    // Validations 
    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, message: 'All fields (Name, Email, Phone) are required' },
        { status: 400 }
      );
    }

    // function call for database connection 
    await connectDB();

    // Saving data directly 
    const enquiry = new Enquiry({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim()
    });

    await enquiry.save();

    // Success response
    return NextResponse.json(
      {
        success: true,
        message: 'Enquiry submitted successfully!',
        data: enquiry
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error processing enquiry:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}