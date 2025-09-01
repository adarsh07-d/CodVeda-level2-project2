import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import debounce from "lodash/debounce";

function App() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Debounced search function
  const fetchUsers = useCallback(
    debounce(async (searchQuery) => {
      if (!searchQuery) {
        setUsers([]);
        return;
      }

      setLoading(true);
      setError("");

      try {
        const response = await axios.get(
          `https://api.github.com/search/users?q=${searchQuery}`
        );
        setUsers(response.data.items);
      } catch (err) {
        setError("Failed to fetch data. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 500), // 500ms debounce
    []
  );

  useEffect(() => {
    fetchUsers(query);
  }, [query, fetchUsers]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>GitHub User Search</h1>
      <input
        type="text"
        placeholder="Search GitHub Users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.input}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={styles.userList}>
        {users.map((user) => (
          <div key={user.id} style={styles.card}>
            <img
              src={user.avatar_url}
              alt={user.login}
              style={styles.avatar}
            />
            <p>{user.login}</p>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              View Profile
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "300px",
    fontSize: "16px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  userList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  card: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#f9f9f9",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
  },
  link: {
    display: "block",
    marginTop: "10px",
    color: "#007bff",
    textDecoration: "none",
  },
};

export default App;
