import { SubscriberArgs, type SubscriberConfig } from "@medusajs/medusa";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import customerCreatedEmailTemplate from "../utils/customer-created-email-template";
import { CustomerDTO } from "@medusajs/framework/types";

export default async function createCustomerHandler({
  event: {
    data: { id },
  },
  container,
}: SubscriberArgs<{ id: string }>) {
  const notificationModuleService = container.resolve(Modules.NOTIFICATION);

  const query = container.resolve(ContainerRegistrationKeys.QUERY);

  const { data: customer } = await query.graph({
    entity: "customer",
    fields: ["*"],
    filters: {
      id,
    },
  });

  const emailTemplate = customerCreatedEmailTemplate(
    customer as unknown as CustomerDTO
  );

  await notificationModuleService.createNotifications({
    to: customer?.[0]?.email as string,
    channel: "email",
    template: emailTemplate,
    data: {
      customer: customer[0],
    },
    content: {
      subject: "Customer Created",
    },
  });
}

export const config: SubscriberConfig = {
  event: "customer.created",
};
