import { SubscriberArgs, type SubscriberConfig } from "@medusajs/framework";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import shipmentCreatedEmailTemplate from "../utils/shipment-created-email-template";

export default async function ShipmentCreatedHandler({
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
      template: shipmentCreatedEmailTemplate(fulfillmentData as any),
      content: {
        subject: "Shipment Created",
      },
    },
  ]);
}

export const config: SubscriberConfig = {
  event: `shipment.created`,
};
