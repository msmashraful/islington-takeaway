const sgMail = require("@sendgrid/mail");

const {
  getAllUsersFromDB,
  unsubscribeUserByEmailInDB,
} = require("../models/userModel");

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUsersFromDB();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch users",
    });
  }
};

const sendBulkEmail = async (req, res) => {
  try {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({
        message: "Subject and message are required",
      });
    }

    const users = await getAllUsersFromDB();

    const subscribedUsers = users.filter(
      (user) =>
        user.email &&
        user.email_consent === 1 &&
        user.unsubscribed !== 1
    );

    if (subscribedUsers.length === 0) {
      return res.status(400).json({
        message: "No subscribed users found",
      });
    }

    for (const user of subscribedUsers) {
      const unsubscribeLink = `${
        process.env.SERVER_URL || "http://localhost:4000"
      }/api/admin/users/unsubscribe?email=${encodeURIComponent(user.email)}`;

      await sgMail.send({
        to: user.email,
        from: process.env.SENDGRID_FROM_EMAIL,
        subject,
        text: `${message}\n\nUnsubscribe: ${unsubscribeLink}`,
        html: `
          <div style="font-family:Arial, sans-serif; padding:20px; color:#1f2937;">
            <div style="max-width:620px; margin:0 auto; border:1px solid #eee6dc; border-radius:18px; overflow:hidden;">
              <div style="background:#111827; color:#ffffff; padding:22px;">
                <h2 style="margin:0; font-size:24px;">Islington Indian Restaurant</h2>
              </div>

              <div style="padding:24px; background:#ffffff;">
                <h3 style="margin-top:0; color:#1f2937;">${subject}</h3>

                <p style="font-size:15px; line-height:1.7; color:#374151;">
                  ${message}
                </p>

                <br/>

                <p style="font-size:15px; line-height:1.7;">
                  Regards,<br/>
                  <strong>Islington Indian Restaurant</strong>
                </p>

                <hr style="margin:25px 0; border:none; border-top:1px solid #eee6dc;" />

                <p style="font-size:12px; color:#6b7280; line-height:1.7;">
                  You received this email because you agreed to receive promotional emails from Islington Indian Restaurant.
                  <br/>
                  If you no longer want to receive these emails, you can
                  <a href="${unsubscribeLink}" style="color:#dc2626; font-weight:bold;">
                    unsubscribe here
                  </a>.
                </p>
              </div>
            </div>
          </div>
        `,
      });
    }

    res.json({
      message: `Email sent to ${subscribedUsers.length} customer(s) successfully`,
    });
  } catch (error) {
    console.error("SendGrid Error:", error.response?.body || error.message);

    res.status(500).json({
      message:
        error.response?.body?.errors?.[0]?.message ||
        "Failed to send email",
    });
  }
};

const unsubscribeUser = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).send("Email is required");
    }

    await unsubscribeUserByEmailInDB(email);

    res.send(`
      <div style="font-family: Arial, sans-serif; padding: 40px; text-align: center; background:#f8f7f2; min-height:100vh;">
        <div style="max-width:560px; margin:60px auto; background:#fff; padding:34px; border-radius:22px; border:1px solid #eee6dc;">
          <h1 style="color:#1f2937;">You have unsubscribed successfully</h1>
          <p style="color:#6b7280; line-height:1.7;">
            You will no longer receive promotional emails from Islington Indian Restaurant.
          </p>
        </div>
      </div>
    `);
  } catch (error) {
    console.error("Unsubscribe error:", error);
    res.status(500).send("Unsubscribe failed");
  }
};

const sendBulkSMS = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        message: "SMS message is required",
      });
    }

    const users = await getAllUsersFromDB();

    const smsUsers = users.filter(
      (user) =>
        user.phone &&
        user.sms_consent === 1
    );

    if (smsUsers.length === 0) {
      return res.status(400).json({
        message: "No SMS subscribed users found",
      });
    }

    console.log("SMS USERS:");
    console.log(smsUsers.map((u) => u.phone));

    console.log("SMS MESSAGE:");
    console.log(message);

    res.json({
      message: `SMS system ready for ${smsUsers.length} customer(s)`,
    });
  } catch (error) {
    console.error("Bulk SMS error:", error);

    res.status(500).json({
      message: "Failed to send SMS",
    });
  }
};

module.exports = {
  getAllUsers,
  sendBulkEmail,
  sendBulkSMS,
  unsubscribeUser,
};