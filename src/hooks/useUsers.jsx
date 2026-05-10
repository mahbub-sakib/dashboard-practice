import { useEffect, useState } from "react";
import { fetchUsers } from "../api/users";

const useUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUsers()
            .then(setUsers)
            .catch(setError)
            .finally(() => setLoading(false));
    }, []);

    return { users, loading, error };
};

export default useUsers;