import { Request } from "express";

export interface IRequest extends Request {
  id?: number;
  nombre?: string;
  usuario?: string;
}
