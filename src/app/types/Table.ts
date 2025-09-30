export interface IUser {
    id: string
    name: string
    username: string
    email: string
    [key: string]: unknown
}

export interface IFetchUsersResponse {
  data: IUser[]
  count: number
  error?: string | null
}