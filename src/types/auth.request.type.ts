import { Request } from 'express';

export interface ARequest extends Request {
  user: any;
}

// export type AResponse = Request & {
//   user: any;
// } as const;