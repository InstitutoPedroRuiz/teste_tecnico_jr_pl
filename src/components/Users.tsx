import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setCount(count + 1);
      });
  }, [users]);

  return (
    <div>
      <h1>Usuários</h1>
      <p>Carregamentos: {count}</p>

      {users.map((user: any) => (
        <div key={user.id}>
          {user.name}
        </div>
      ))}
    </div>
  );
}
