import { SubscriberArgs, type SubscriberConfig } from "@medusajs/framework";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import shipmentDeliveredEmailTemplate from "../utils/shipment-delivered-email-template";

export default async function ShipmentDeliveredHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const query = await container.resolve(ContainerRegistrationKeys.QUERY);
  const notificationModule = await container.resolve(Modules.NOTIFICATION);

  const fulfillmentData = await query.graph({
    entity: "fulfillment",
    fields: [
      "*",
      "data",
      "items.*",
      "order.customer.*",
      "order.shipping_address.*",
    ],
    filters: {
      id: data.id,
    },
  });

  await notificationModule.createNotifications([
    {
      to: (fulfillmentData?.data?.[0]?.order?.customer as any)?.email,
      channel: "email",
      template: shipmentDeliveredEmailTemplate(fulfillmentData as any),
      content: {
        subject: "Order Delivered",
      },
    },
  ]);
}

export const config: SubscriberConfig = {
  event: `delivery.created`,
};
