// backend/src/modules/postmark/services.ts
import {
  AbstractNotificationProviderService,
  MedusaError,
} from "@medusajs/framework/utils";
import {
  Logger,
  ProviderSendNotificationDTO,
  ProviderSendNotificationResultsDTO,
} from "@medusajs/framework/types";
import { ServerClient } from "postmark"; // Make sure you have the postmark package installed

type InjectedDependencies = {
  logger: Logger;
};

type PostmarkOptions = {
  api_key: string;
  from: string;
};

export class PostmarkNotificationService extends AbstractNotificationProviderService {
  static identifier = "notification-postmark";
  private client: ServerClient;
  private options: PostmarkOptions;
  private logger: Logger;

  constructor({ logger }: InjectedDependencies, options: PostmarkOptions) {
    super();
    this.client = new ServerClient(options.api_key);
    this.options = options;
    this.logger = logger;
  }

  static validateOptions(options: Record<any, any>) {
    if (!options.api_key) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Option `api_key` is required in the provider's options."
      );
    }
    if (!options.from) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Option `from` is required in the provider's options."
      );
    }
  }

  async send(
    notification: ProviderSendNotificationDTO
  ): Promise<ProviderSendNotificationResultsDTO> {
    try {
      const result = await this.client.sendEmail({
        From: this.options.from,
        To: notification.to,
        Subject: notification.content?.subject || "New Email",
        HtmlBody: notification.template || "",
        // TextBody: notification.data || "",
      });
      console.log("result", result);

      return { id: result.MessageID };
    } catch (error) {
      this.logger.error("Failed to send email via Postmark", error);
      return {};
    }
  }
}

export default PostmarkNotificationService;
