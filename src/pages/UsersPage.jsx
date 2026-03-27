import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import useDebounce from "../hooks/useDebounce";
import UserCard from "../components/UserCard/UserCard";

export default function UsersPage() {
  const { users, loading, error } = useContext(UserContext);

  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
  );

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>Error: {error}</h2>;

  return (
    <div className="users-page">
      <h1>Users</h1>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredUsers.length === 0 ? (
        <p>No users found</p>
      ) : (
        filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))
      )}
    </div>
  );
}