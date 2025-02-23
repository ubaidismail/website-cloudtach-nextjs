import { NextResponse } from "next/server";
const nodemailer = require('nodemailer');

export async function POST(request: Request){

    const username = process.env.NEXT_PUBLIC_PERSONAL_EMAIL;
    const password = process.env.NEXT_PUBLIC_EMAIL_PASSWORD;

    if (!username || !password) {
        return NextResponse.json({ error: "SMTP credentials missing" }, { status: 500 });
    }
    const data = await request.json();
    const { subcriber_email } = data;
    const transporter = nodemailer.createTransport({
        host: 'smtp.cloudtach.com',
        port: 465,
        secure: true,
        auth: {
            user: username,
            pass: password,
        }
    });

    try {

        const mail = await transporter.sendMail({
            from: username,
            to: username,
            replyTo: subcriber_email,
            subject: `Guest Subcription`,
            html: `
            <p>Message: Guest subcribed with following emai: ${subcriber_email} </p>
            </br>
            </br>
            <p>Sent from Cloudtach website</p>
            `,
        })
        // send confirmation email to user
        await transporter.sendMail({
            from: 'no-reply@cloudtach.com',
            to: subcriber_email,
            subject: `Thank you for subcribing!`,
            html: `
            <p>Thank you for subcribing! </p>
            </br>
            </br>
            `,
        })

        return NextResponse.json({ message: "Success: Thanks for subcribing!" })
        
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}