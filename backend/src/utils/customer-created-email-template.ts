import { CustomerDTO } from "@medusajs/framework/types";

const customerCreatedEmailTemplate = (data: CustomerDTO) => {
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
      <h2>Customer Created</h2>
      
    </div>
    <div class="content">
    
    <p>Welcome to our storefront, ${data[0].first_name ?? ""} ${data[0].last_name ?? ""}</p>
</div>
    <div class="footer">
      <a href="mailto:support@example.com">support@example.com</a></p>
    </div>
  </div>
</body>
</html>`;
};

export default customerCreatedEmailTemplate;
