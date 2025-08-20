import { UserInterface } from "./userinterface";

export interface UserRequestInterface {
    limit: number,
    total: number,
    skip: number,
    users: Array<UserInterface>
}