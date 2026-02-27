import { Resend } from 'resend';

// Initialize a singleton instance of the Resend client
const resendKey = process.env.RESEND_API_KEY || 're_mock_key';
export const resend = new Resend(resendKey);

export const sendReceiptEmail = async (email: string, orderId: string, total: number) => {
    try {
        const { data, error } = await resend.emails.send({
            from: 'TechStore <onboarding@resend.dev>',
            to: [email],
            subject: `Order Confirmation #${orderId}`,
            html: `
        <div>
          <h1>Thank you for your order!</h1>
          <p>Your order <strong>${orderId}</strong> has been successfully processed.</p>
          <h2>Total Paid: $${total.toFixed(2)}</h2>
          <br />
          <p>We will notify you once it ships.</p>
        </div>
      `,
        });

        if (error) {
            console.error("Resend API error:", error);
            throw error;
        }
        return data;
    } catch (err) {
        console.error("Error sending email via Resend:", err);
        throw err;
    }
};
