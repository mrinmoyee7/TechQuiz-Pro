
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import handlebars from "handlebars";

const mailer = async (receiverEmail, code) => {
    try {
        const templateSource = fs.readFileSync(path.join(__dirname, './templates', 'index.hbs'), 'utf-8')
        const template = handlebars.compile(templateSource);

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: 'techquizpro@gmail.com',
                pass: 'tbqd qcsq gtye pdza',
            },
            tls: {
                rejectUnauthorized: false // Optionally, set to true for strict TLS validation
            }
        });

        const sentEmail = await transporter.sendMail({
            from: 'TechQuiz Pro OTP <xyz123@gmail.com>',
            to: receiverEmail,
            subject: "OTP for Reset Password",
            html: `
                <p>Hello, <br/><br/>Your One Time Password (OTP) for Reset Password is <strong>${code}</strong><br/><br/>
                # The OTP is valid for a period of one hour.<br/><br/><br/>
                * Kindly do not reply to this email as it is sent from an unmonitored mailbox.<br/>
                ** For any queries, do write to us at techquizpro@gmail.com<br/><br/><br/>
                Thanks<br/>Team TechQuiz Pro</p>
            `
        });

        console.log("Email sent successfully");
        return sentEmail;
    } catch (err) {
        console.error("Email not sent:", err);
        throw err;
    }
}

export default mailer;

