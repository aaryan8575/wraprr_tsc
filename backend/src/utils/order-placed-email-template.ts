import { AdminOrder } from "@medusajs/framework/types";

const orderPlacedEmailTemplate = (data: AdminOrder) => {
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
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }
    .header {
      background-color: #4CAF50;
      color: white;
      text-align: center;
      padding: 25px;
    }
    .content {
      padding: 30px;
      color: #333333;
    }
    .order-details {
      background-color: #f9f9f9;
      border-radius: 5px;
      padding: 15px;
      margin: 20px 0;
    }
    .items-table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    .items-table th, .items-table td {
      padding: 12px;
      border: 1px solid #e0e0e0;
      text-align: left;
    }
    .items-table th {
      background-color: #f5f5f5;
      font-weight: 600;
    }
    .total-section {
      margin: 20px 0;
      text-align: right;
      font-size: 16px;
    }
    .footer {
      background-color: #f5f5f5;
      padding: 20px;
      text-align: center;
      font-size: 14px;
      color: #666666;
    }
    .thank-you {
      font-size: 18px;
      color: #4CAF50;
      margin-bottom: 20px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>Order Confirmation</h2>
      <p>Order #${data?.id}</p>
    </div>
    
    <div class="content">
      <p class="thank-you">Thank you for your order!</p>
      <p>Dear ${data?.email},</p>
      <p>We're excited to confirm that your order has been successfully placed.</p>

      <div class="order-details">
        <strong>Order Date:</strong> ${new Date().toLocaleDateString()}<br>
        <strong>Shipping Address:</strong><br>
        ${data?.shipping_address?.address_1 || ""}<br>
        ${data?.shipping_address?.city || ""}, ${
          data?.shipping_address?.postal_code || ""
        }<br>
        ${data?.shipping_address?.country_code || ""}
      </div>

      <table class="items-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Variant</th>
            <th>Quantity</th>
            <th>Price (INR)</th>
          </tr>
        </thead>
        <tbody>
          ${data?.items
            ?.map(
              (item) => `
            <tr>
              <td>${item?.product_title}</td>
              <td>${item?.variant_title || "-"}</td>
              <td>${item?.quantity}</td>
              <td>₹${(item?.unit_price as number).toFixed(2)}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>

      <div class="total-section">
        <p style="font-size: 18px; font-weight: bold; color: #4CAF50;">
          <strong>Total:</strong> ₹${(
            data?.payment_collections?.[0]?.amount || 0
          ).toFixed(2)}
        </p>
      </div>

      <p>We'll send you another email once your order ships. You can also track your order status by logging into your account.</p>

     
    </div>

    <div class="footer">
      <p>If you have any questions about your order, please contact our customer service team at<br>
      <a href="mailto:support@example.com">support@example.com</a></p>
    </div>
  </div>
</body>
</html>`;
};

export default orderPlacedEmailTemplate;
