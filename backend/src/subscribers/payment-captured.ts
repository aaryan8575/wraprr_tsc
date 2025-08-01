import { SubscriberArgs, type SubscriberConfig } from "@medusajs/framework";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import paymentCapturedEmailTemplate from "../utils/payment-captured-email-template";

export default async function PaymentCapturedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const query = await container.resolve(ContainerRegistrationKeys.QUERY);

  const notificationModule = await container.resolve(Modules.NOTIFICATION);

  const paymentData = await query.graph({
    entity: "payment",
    fields: ["*", "order_id", "data", "customer_id"],
    filters: {
      id: data.id,
    },
  });

  const paymentCollection = await query.graph({
    entity: "payment_collection",
    fields: ["*", "order.*"],
    filters: {
      id: paymentData?.data[0]?.payment_collection_id,
    },
  });

  await notificationModule.createNotifications([
    {
      to: paymentCollection?.data?.[0]?.order?.email as string,
      channel: "email",
      template: paymentCapturedEmailTemplate(paymentCollection),
      content: {
        subject: "Payment Captured",
      },
    },
  ]);
}

export const config: SubscriberConfig = {
  event: `payment.captured`,
};
