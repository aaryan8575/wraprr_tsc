const paymentCapturedEmailTemplate = (paymentCollection) => {
  const invoiceUrl = paymentCollection?.data?.[0]?.order?.metadata?.invoiceUrl;
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 30px auto;
      background-color: #fff;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 0 10px rgba(0,0,0,0.05);
    }
    .header {
      background-color: #4caf50;
      color: white;
      padding: 20px;
      text-align: center;
    }
    .content {
      padding: 30px;
      color: #333;
    }
    .section-title {
      margin-bottom: 15px;
      font-size: 18px;
      font-weight: bold;
    }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
    }
    .info-table td {
      padding: 8px;
      border-bottom: 1px solid #eee;
    }
    .footer {
      background: #f0f0f0;
      text-align: center;
      padding: 20px;
      font-size: 14px;
      color: #777;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>Payment Captured Successfully</h2>
    </div>
    <div class="content">
      <p>Dear ${paymentCollection?.data?.[0]?.order?.email},</p>
      <p>We’re writing to confirm that your payment of <strong>₹${Number(
        paymentCollection?.data?.[0]?.amount
      ).toFixed(
        2
      )}</strong> has been successfully captured for your order <strong>#${
        paymentCollection?.data?.[0]?.order?.id
      }</strong>.</p>

      <div class="section-title">Payment Details</div>
      <table class="info-table">
        <tr>
          <td><strong>Amount</strong></td>
          <td>₹${Number(paymentCollection?.data?.[0]?.amount).toFixed(2)}</td>
        </tr>
        <tr>
          <td><strong>Payment Status</strong></td>
          <td>${paymentCollection?.data?.[0]?.status}</td>
        </tr>
        <tr>
          <td><strong>Order ID</strong></td>
          <td>#${paymentCollection?.data?.[0]?.order?.id}</td>
        </tr>
      </table>

      <p>Thank you for shopping with us! If you have any questions or need further assistance, feel free to reach out.</p>
    </div>

    <div class="footer">
      If you have any questions, contact us at <a href="mailto:support@example.com">support@example.com</a><br />
      &copy; 2025 Your Company Name
    </div>
  </div>
</body>
</html>

`;
};

export default paymentCapturedEmailTemplate;
