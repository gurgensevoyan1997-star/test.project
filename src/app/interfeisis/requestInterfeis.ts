import { UserInterfeis } from "./usersinterfes";


export interface RequestInterfeis {
    limit: number,
    total: number,
    skip: number,
    users: Array<UserInterfeis>
}