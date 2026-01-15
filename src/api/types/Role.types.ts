import { RoleEnum } from './enum/roleEnum.types';
import { User } from './User.types';

export interface Role {
    id: number;
    name: RoleEnum;
    description: string;
    permission: string;
    users?: User[];
}