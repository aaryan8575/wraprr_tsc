import { ICustomerModuleService } from "@medusajs/framework/types";
import { Modules } from "@medusajs/framework/utils";
import { StepResponse, createStep } from "@medusajs/framework/workflows-sdk";

export type GetCustomersStepInput = { email?: string };

export const getCustomersStepId = "get-customer-data";

export const getCustomersStep = createStep(
	getCustomersStepId,
	async (data: GetCustomersStepInput, { container }) => {
		const service = container.resolve<ICustomerModuleService>(Modules.CUSTOMER);
		if (!data.email) {
			return new StepResponse(null);
		}

		const customer = await service.listCustomers({ email: data.email });

		return new StepResponse(customer[0]);
	}
);
