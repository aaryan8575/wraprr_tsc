import { MedusaError, Modules } from "@medusajs/framework/utils";
import {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http";

import { HttpTypes, ICustomerModuleService } from "@medusajs/framework/types";

import { createCustomerAccountWorkflow } from "../../../workflows/create-customer-account";
import { createCustomersWorkflow } from "@medusajs/medusa/core-flows";
import { refetchCustomer } from "../../../utils/refetch-customer";

export const POST = async (
  req: AuthenticatedMedusaRequest<HttpTypes.StoreCreateCustomer>,
  res: MedusaResponse<HttpTypes.StoreCustomerResponse>
) => {
  // If `actor_id` is present, the request carries authentication for an existing customer
  if (req.auth_context.actor_id) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      "Request already authenticated as a customer."
    );
  }
  const data = req.body;
  console.log({ auth_context: req.auth_context });
  const service = req.scope.resolve<ICustomerModuleService>(Modules.CUSTOMER);

  const customerData1 = await service.listCustomers({ email: data.email });
  console.log("customerData1");
  console.dir(customerData1, { depth: null });

  let customerRes;
  if (!customerData1.length) {
    const customers = await createCustomersWorkflow(req.scope).run({
      input: {
        customersData: [
          {
            ...data,
            has_account: true,
          },
        ],
      },
    });
    console.log("customers");
    console.dir(customers, { depth: null });

    customerRes = customers.result[0];
  } else {
    if (!customerData1[0].has_account) {
      await service.updateCustomers(customerData1[0].id, {
        has_account: true,
      } as unknown as any);
    }
    customerRes = customerData1[0];
  }
  console.log("customerRes");
  console.dir(customerRes, { depth: null });

  const createCustomers = createCustomerAccountWorkflow(req.scope);

  const { result } = await createCustomers.run({
    input: {
      authIdentityId: req.auth_context.auth_identity_id,
      id: customerRes.id,
    },
  });

  const customer = await refetchCustomer(customerRes.id, req.scope, [
    "id",
    "email",
    "company_name",
    "first_name",
    "last_name",
    "phone",
    "metadata",
    "has_account",
    "deleted_at",
    "created_at",
    "updated_at",
    "*addresses",
  ]);

  res.status(200).json({ customer });
};
