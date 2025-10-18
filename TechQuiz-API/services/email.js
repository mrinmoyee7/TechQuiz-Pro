import nodemailer from 'nodemailer';
import config from '../../config';
import { GetMarketingAttachmentUrl } from './cdn.js';

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'xyz123@gmail.com',
        pass: 'idgivcssdsdfsfs255d',
    },
});

const SendLoginOTPMail = async (email, otp) => {
    var mailOptions = {
        from: 'TechQuiz Pro OTP <xyz123@gmail.com>',
        to: email,
        subject: "OTP for Logging In",
        html:
            "<p> Hello " +
            ", <br/><br/>Your One Time Password(OTP) for Login is <strong>" +
            otp +
            "</strong><br/><br/><p><b>#The OTP is valid for a period of one-hour.<br/><br/><br/>*Kindly do not reply to this email as it is sent from an unmonitored mailbox.<br/>**For any queries, do write to us at xyz123@gmail.com</b><br/><br/><br/>Thanks<br/>Team TechQuiz Pro</p>",
    };

    return await transporter.sendMail(mailOptions);
};

const ResendLoginOTPMail = async (email, otp) => {
    var mailOptions = {
        from: 'TechQuiz Pro OTP <xyz123@gmail.com>',
        to: email,
        subject: "New OTP for Logging In",
        html:
            "<p> Hello " +
            ", <br/><br/>Your One Time Password(OTP) for Login is <strong>" +
            otp +
            "</strong><br/><br/><p><b>#The OTP is valid for a period of one-hour.<br/><br/><br/>*Kindly do not reply to this email as it is sent from an unmonitored mailbox.<br/>**For any queries, do write to us at xyz123@gmail.com</b><br/><br/><br/>Thanks<br/>Team TechQuiz Pro</p>",
    };

    return await transporter.sendMail(mailOptions);
};

const SendMarketingMail = async (email, subject, html, mailAttachments) => {
    let attachments = [];

    for (const a of mailAttachments) {
        attachments.push({
            filename: a.name,
            href: await GetMarketingAttachmentUrl(a.url),
            contentType: a.fileType,
        });
    }

    const mailOptions = {
        from: 'TechQuiz Pro Support!! <xyz123@gmail.com>',
        to: email,
        subject,
        html,
        attachments,
    };

    return await transporter.sendMail(mailOptions);
};

