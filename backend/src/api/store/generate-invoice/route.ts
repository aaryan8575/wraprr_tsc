import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { IOrderModuleService } from "@medusajs/framework/types";

import { Modules } from "@medusajs/framework/utils";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";

export const GET = async (req: MedusaRequest, res: MedusaResponse) => {
  const documentsModuleService = req.scope.resolve(
    "documentsModuleService"
  ) as any;

  const orderId = req.query.orderId as string;
  const includeBuffer = req.query.includeBuffer;

  try {
    const query = req.scope.resolve(ContainerRegistrationKeys.QUERY);

    const orderModuleService: IOrderModuleService = req.scope.resolve(
      Modules.ORDER
    );

    const {
      data: [orderWithInvoice],
    } = await query.graph({
      entity: "order",
      filters: {
        id: [orderId],
      },
      fields: ["document_invoice.*"],
    });

    const orderDto = await orderModuleService.retrieveOrder(orderId, {
      select: ["*", "item_total", "shipping_total", "tax_total"],
      relations: ["shipping_address", "billing_address", "items"],
    });

    if (orderWithInvoice.document_invoice && orderId) {
      const result = await documentsModuleService.getInvoice(
        orderDto,
        orderWithInvoice.document_invoice.id,
        includeBuffer !== undefined
      );

      res.status(200).json(result);
    } else {
      const resultInvoice =
        await documentsModuleService.generateInvoiceForOrder(orderDto);

      res.status(200).json(resultInvoice);
    }
  } catch (e) {
    res.status(400).json({
      message: e.message,
    });
  }
};
