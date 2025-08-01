import { SubscriberArgs, type SubscriberConfig } from "@medusajs/medusa";
import { Modules } from "@medusajs/framework/utils";
import resetPasswordEmailTemplate from "../utils/reset-password-email-template";

export default async function resetPasswordTokenHandler({
  event: {
    data: { entity_id: email, token, actor_type },
  },
  container,
}: SubscriberArgs<{ entity_id: string; token: string; actor_type: string }>) {
  const notificationModuleService = container.resolve(Modules.NOTIFICATION);

  console.log({ token, email, actor_type });

  const urlPrefix =
    actor_type === "customer"
      ? process.env.FRONTEND_URL
      : "https://admin.com/app";

  const url = `${urlPrefix}/reset-password?token=${token}&email=${email}`;

  const emailTemplate = resetPasswordEmailTemplate(url);

  await notificationModuleService.createNotifications({
    to: email,
    channel: "email",
    template: emailTemplate,
    data: {
      url: `${urlPrefix}/reset-password?token=${token}&email=${email}`,
    },
    content: {
      subject: "Password Reset",
    },
  });
}

export const config: SubscriberConfig = {
  event: "auth.password_reset",
};
