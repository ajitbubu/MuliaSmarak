import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Email configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface ApplicationData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  fatherName: string;
  motherName: string;
  occupation: string;
  annualIncome: string;
  
  // Academic Information
  currentClass: string;
  school: string;
  board: string;
  previousMarks: string;
  subjects: string;
  
  // Essay
  careerGoals: string;
  
  // Declaration
  agreeTerms: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract text data
    const applicationData: ApplicationData = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      dateOfBirth: formData.get('dateOfBirth') as string,
      gender: formData.get('gender') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      pincode: formData.get('pincode') as string,
      fatherName: formData.get('fatherName') as string,
      motherName: formData.get('motherName') as string,
      occupation: formData.get('occupation') as string,
      annualIncome: formData.get('annualIncome') as string,
      currentClass: formData.get('currentClass') as string,
      school: formData.get('school') as string,
      board: formData.get('board') as string,
      previousMarks: formData.get('previousMarks') as string,
      subjects: formData.get('subjects') as string,
      careerGoals: formData.get('careerGoals') as string,
      agreeTerms: formData.get('agreeTerms') === 'true',
    };

    // Extract files
    const files = {
      marksheet: formData.get('marksheet') as File,
      incomeCertificate: formData.get('incomeCertificate') as File,
      photo: formData.get('photo') as File,
      idProof: formData.get('idProof') as File,
    };

    // Validate required fields
    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender',
      'address', 'city', 'state', 'pincode', 'fatherName', 'motherName',
      'occupation', 'annualIncome', 'currentClass', 'school', 'board',
      'previousMarks', 'subjects', 'careerGoals'
    ];

    for (const field of requiredFields) {
      if (!applicationData[field as keyof ApplicationData]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(applicationData.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate phone format (Indian mobile number)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(applicationData.phone)) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    // Validate essay length
    const wordCount = applicationData.careerGoals.trim().split(/\s+/).length;
    if (wordCount < 300 || wordCount > 800) {
      return NextResponse.json(
        { error: 'Essay must be between 300 and 800 words' },
        { status: 400 }
      );
    }

    // Validate files
    const requiredFiles = ['marksheet', 'incomeCertificate', 'photo', 'idProof'];
    for (const fileKey of requiredFiles) {
      const file = files[fileKey as keyof typeof files];
      if (!file || file.size === 0) {
        return NextResponse.json(
          { error: `Missing required file: ${fileKey}` },
          { status: 400 }
        );
      }
      
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { error: `File ${fileKey} exceeds 5MB limit` },
          { status: 400 }
        );
      }
    }

    // Generate application ID
    const applicationId = `APP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Prepare email content
    const emailHtml = `
      <h2>New Scholarship Application Received</h2>
      <p><strong>Application ID:</strong> ${applicationId}</p>
      <p><strong>Submitted on:</strong> ${new Date().toLocaleString()}</p>
      
      <h3>Personal Information</h3>
      <ul>
        <li><strong>Name:</strong> ${applicationData.firstName} ${applicationData.lastName}</li>
        <li><strong>Email:</strong> ${applicationData.email}</li>
        <li><strong>Phone:</strong> ${applicationData.phone}</li>
        <li><strong>Date of Birth:</strong> ${applicationData.dateOfBirth}</li>
        <li><strong>Gender:</strong> ${applicationData.gender}</li>
        <li><strong>Address:</strong> ${applicationData.address}, ${applicationData.city}, ${applicationData.state} - ${applicationData.pincode}</li>
        <li><strong>Father's Name:</strong> ${applicationData.fatherName}</li>
        <li><strong>Mother's Name:</strong> ${applicationData.motherName}</li>
        <li><strong>Parents' Occupation:</strong> ${applicationData.occupation}</li>
        <li><strong>Annual Income:</strong> ${applicationData.annualIncome}</li>
      </ul>
      
      <h3>Academic Information</h3>
      <ul>
        <li><strong>Current Class:</strong> ${applicationData.currentClass}</li>
        <li><strong>School:</strong> ${applicationData.school}</li>
        <li><strong>Board:</strong> ${applicationData.board}</li>
        <li><strong>Previous Year Marks:</strong> ${applicationData.previousMarks}%</li>
        <li><strong>Subjects/Stream:</strong> ${applicationData.subjects}</li>
      </ul>
      
      <h3>Career Goals Essay</h3>
      <p>${applicationData.careerGoals.replace(/\n/g, '<br>')}</p>
      
      <h3>Documents Submitted</h3>
      <ul>
        <li>Marksheet: ${files.marksheet.name}</li>
        <li>Income Certificate: ${files.incomeCertificate.name}</li>
        <li>Photo: ${files.photo.name}</li>
        <li>ID Proof: ${files.idProof.name}</li>
      </ul>
      
      <p><em>Please review the application and contact the applicant within 2-3 weeks.</em></p>
    `;

    // Send email notification to admin
    const adminEmail = process.env.ADMIN_EMAIL || 'muliasmarak@gmail.com';
    
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: adminEmail,
          subject: `New Scholarship Application - ${applicationData.firstName} ${applicationData.lastName}`,
          html: emailHtml,
        });

        // Send confirmation email to applicant
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: applicationData.email,
          subject: 'Scholarship Application Received - MuliaSmarak',
          html: `
            <h2>Thank you for your scholarship application!</h2>
            <p>Dear ${applicationData.firstName},</p>
            <p>We have successfully received your scholarship application for the Dr. Damodar Sahu Memorial Scholarship.</p>
            <p><strong>Application ID:</strong> ${applicationId}</p>
            <p><strong>Submitted on:</strong> ${new Date().toLocaleString()}</p>
            <p>Our team will review your application and contact you within 2-3 weeks with an update.</p>
            <p>If you have any questions, please feel free to contact us.</p>
            <p>Best regards,<br>MuliaSmarak Team</p>
          `,
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Continue with the response even if email fails
      }
    }

    // In a real application, you would save this data to a database
    // For now, we'll just log it
    console.log('New scholarship application received:', {
      applicationId,
      applicant: `${applicationData.firstName} ${applicationData.lastName}`,
      email: applicationData.email,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully',
      applicationId,
    });

  } catch (error) {
    console.error('Application submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}