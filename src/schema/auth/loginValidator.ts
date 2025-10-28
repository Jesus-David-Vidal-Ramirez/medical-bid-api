import * as z from "zod";
import { IloginInterface } from "@/interface";

const userLoginValidator = z.object({
  username: z.string({
    message: "El campo username es obligatorio",
  }),
  password: z.string({
    message: "El campo password es obligatorio",
  }),
});

const validatorUserLogin = (object: IloginInterface) => {
  return userLoginValidator.safeParse(object);
};

export { validatorUserLogin };
