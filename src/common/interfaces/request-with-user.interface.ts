import { Request } from 'express';

export interface RequestWithUser extends Request {
  user: {
    userUuid: string;
    username: string;
    name: string;
  };
}
