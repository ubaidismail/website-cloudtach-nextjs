import { NextResponse } from "next/server";
const nodemailer = require('nodemailer');

export async function POST(request: Request) {
    
        const username = process.env.NEXT_PUBLIC_PERSONAL_EMAIL;
        const password = process.env.NEXT_PUBLIC_EMAIL_PASSWORD;
        console.log(password);
        if (!username || !password) {
            return NextResponse.json({ error: "SMTP credentials missing" }, { status: 500 });
        }

        const data = await request.json();
        const { name, email, message, phone } = data;
        // console.log(data);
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
            replyTo: email,
            subject: `Website query from ${email}`,
            html: `
            <p>Name: ${name} </p>
            <p>Email: ${email} </p>
            <p>Phone: ${phone} </p>
            <p>Message: ${message} </p>
            </br>
            </br>
            <p>Sent from cloudtach website</p>
            `,
        })

        return NextResponse.json({ message: "Success: email was sent" })

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })

    }

}
