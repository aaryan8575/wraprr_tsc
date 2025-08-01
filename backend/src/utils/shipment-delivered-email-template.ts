const shipmentDeliveredEmailTemplate = (data: any) => {
  console.log("data", JSON.stringify(data));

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
    .product {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
    }
    .product img {
      width: 80px;
      height: 80px;
      object-fit: contain;
      border: 1px solid #ccc;
      border-radius: 8px;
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
      <h2>Your Package Has Been Delivered!</h2>
    </div>
    <div class="content">
      <p>Hi ${data?.data?.[0]?.order?.customer?.first_name || data?.data?.[0]?.order?.shipping_address?.first_name} ${
        data?.data?.[0]?.order?.customer?.last_name ||
        data?.data?.[0]?.order?.shipping_address?.last_name
      },</p>
      <p>We’re happy to let you know that your order has been successfully delivered.</p>


      <div class="section-title">Address</div>
      <table class="info-table">
        <tr>
          <td><strong>Name:</strong></td>
          <td>${data?.data?.[0]?.order?.customer?.first_name || data?.data?.[0]?.order?.shipping_address?.first_name} ${
            data?.data?.[0]?.order?.customer?.last_name ||
            data?.data?.[0]?.order?.shipping_address?.last_name
          }</td>
        </tr>
        <tr>
          <td><strong>Address:</strong></td>
          <td>${data?.data?.[0]?.order?.shipping_address?.address_1}, ${
            data?.data?.[0]?.order?.shipping_address?.city
          }, ${data?.data?.[0]?.order?.shipping_address?.province}, ${
            data?.data?.[0]?.order?.shipping_address?.postal_code
          }, ${data?.data?.[0]?.order?.shipping_address?.country_code}</td>
        </tr>
        <tr>
          <td><strong>Phone:</strong></td>
          <td>${data?.data?.[0]?.order?.shipping_address?.phone || ""}</td>
        </tr>
        <tr>
          <td><strong>Email:</strong></td>
          <td>${data?.data?.[0]?.order?.customer?.email || data?.data?.[0]?.order?.shipping_address?.email}</td>
        </tr>
      </table>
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

export default shipmentDeliveredEmailTemplate;
