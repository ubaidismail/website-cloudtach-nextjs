import { NextResponse } from "next/server";
const nodemailer = require('nodemailer');

export async function POST(request: Request) {
    
        const username = process.env.NEXT_PUBLIC_PERSONAL_EMAIL;
        const password = process.env.NEXT_PUBLIC_EMAIL_PASSWORD;

        if (!username || !password) {
            return NextResponse.json({ error: "SMTP credentials missing" }, { status: 500 });
        }

        const data = await request.json();
        const { name, email, message, company } = data;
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
            <p>Company Name: ${company} </p>
            <p>Message: ${message} </p>
            </br>
            </br>
            <p>Sent from cloudtach website</p>
            `,
        })

        return NextResponse.json({ message: "Success: Your message has been received!" })

    } catch (error) {
        console.log(error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })

    }

}
