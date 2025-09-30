'use client'
import React, { useEffect, useState, useMemo } from "react";
import { IUser, IFetchUsersResponse } from '@/app/types/Table'
import '@/app/styles/Table.css'

interface IProps {
  fetchData: () => Promise<IFetchUsersResponse>
}

// --------------------------------------------------------------------------------------------
// Notes / Thought process:

// 1. I implemented the data fetching in the Server component, 
//    in this way it's much faster and also hides the network request from the clioent browser.

// 2. Since i dont't know if the endpoint accepts parameters for sorting or filtering and search,
//   I will assume to implement that logic directly in my component


// --------------------------------------------------------------------------------------------


export default function UserTable(props: IProps) {

  const { fetchData } = props

  // 👉 States for users, loading, error, search, and sorting
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  // 👉 TODO: Fetch users from API
  useEffect(() => {
    handleFetchData()
  }, []);

  const handleFetchData = async () => {
    setLoading(true)
    const result = await fetchData()
    const { data, error } = result

    setUsers(data)
    setLoading(false)

    if (error) {
      setError(error)
    }
  }

  // 👉 TODO: Filter and sort users based on search and sortAsc
  const filteredUsers = useMemo(() => {
    // return filtered and sorted users here

    return users
      .filter(user => user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => sortAsc ? Number(a.id) - Number(b.id) : Number(b.id) - Number(a.id))

  }, [users, search, sortAsc]);

  // 👉 Render UI
  return (
    <div style={{ padding: 20 }}>
      <h2>User Table</h2>

      {/* Search Box */}
      <input
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Sort Toggle */}
      <button onClick={() => setSortAsc(!sortAsc)}>
        Sort by Name ({sortAsc ? "Asc" : "Desc"})
      </button>

      {/* Show loading, error, or table */}
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <table border={1} cellPadding="6" style={{ marginTop: 10 }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
