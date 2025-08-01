import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { Modules } from "@medusajs/framework/utils";

type CustomerDataType = {
  email: string;
  password: string;
  newPassword: string;
};

export const POST = async (
  req: MedusaRequest<CustomerDataType>,
  res: MedusaResponse
) => {
  const authModuleService = req.scope.resolve(Modules.AUTH);

  const authData = {
    body: req.body,
  };

  const response = await authModuleService.authenticate("emailpass", authData);

  if (!response.success) {
    return res.status(401).send({
      message: "Invalid credentials",
    });
  }

  const passwordReset = await authModuleService.updateProvider("emailpass", {
    email: authData.body.email,
    password: req.body.newPassword,
    entity_id: response.authIdentity?.provider_identities?.[0].entity_id,
  });

  res.send({ message: passwordReset.success });
};
