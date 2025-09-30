import Table from '@/app/Table'

import { IFetchUsersResponse, IUser } from '@/app/types/Table'


export default async function Home() {

  const fetchData = async (): Promise<IFetchUsersResponse> => {
    'use server'

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')

      // check if the reponse is a success
      if (!response.ok) {
        // if not, then return an empty data, with the error message

        return {
          count: 0,
          data: [] as IUser[],
          error: `Failed to fetch users: ${response.status} ${response.statusText}`
        }
      }

      // if success, then return the response data
      const data: IUser[] = await response.json()

      return {
        count: data.length,
        data
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      return {
        count: 0,
        data: [] as IUser[],
        error: error as string | null
      }
    }
  }

  return (
    <div className="flex justify-center items-center">
      <Table fetchData={fetchData} />
    </div>
  );
}
