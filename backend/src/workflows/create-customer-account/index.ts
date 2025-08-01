import {
	createWorkflow,
	WorkflowData,
	WorkflowResponse,
} from "@medusajs/framework/workflows-sdk";
import { setAuthAppMetadataStep } from "@medusajs/medusa/core-flows";

export type CreateCustomerAccountWorkflowInput = {
	authIdentityId: string;
	// 	customerData: CreateCustomerDTO;
	id: string;
};

export const createCustomerAccountWorkflowId = "create-customer-account-custom";

export const createCustomerAccountWorkflow = createWorkflow(
	createCustomerAccountWorkflowId,
	(
		input: WorkflowData<CreateCustomerAccountWorkflowInput>
	): WorkflowResponse<void> => {
		// validateCustomerAccountCreation(input);

		// const customerData = transform({ input }, (data) => {
		// 	return {
		// 		...data.input.customerData,
		// 		has_account: !!data.input.authIdentityId,
		// 	};
		// });

		// const oldCustomer = getCustomersStep({
		// 	email: customerData.email!,
		// });

		// const existingCustomer = transform({ oldCustomer }, (data) => {
		// 	return {
		// 		oldCustomer,
		// 	};
		// });

		// let customer: any = null;

		// if (!existingCustomer) {
		// 	const customers = createCustomersWorkflow.runAsStep({
		// 		input: {
		// 			customersData: [customerData],
		// 		},
		// 	});

		// 	customer = transform(
		// 		customers,
		// 		(customers: CustomerDTO[]) => customers[0]
		// 	);
		// } else {
		// 	customer = existingCustomer;
		// }

		setAuthAppMetadataStep({
			authIdentityId: input.authIdentityId,
			actorType: "customer",
			value: input.id,
		});

		return new WorkflowResponse(undefined);
	}
);
