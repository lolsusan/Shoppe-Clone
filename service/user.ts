import { User } from "@/interface/user";

const getUsers = async (): Promise<User[]> => {
  try {
    const res = await fetch("https://api.escuelajs.co/api/v1/users");
    const data: User[] = await res.json();
    return data;
  } catch (err) {
    console.log(err);
    return [];
  }
};

const updateUser = async (id: number, userData: Partial<User>) => {
  try {
    const res = await fetch("https://api.escuelajs.co/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          mutation UpdateUser($id: ID!, $changes: UpdateUserDto!) {
            updateUser(id: $id, changes: $changes) {
              id
              name
              email
              avatar
              role
            }
          }
        `,
        variables: {
          id: id,
          changes: userData,
        },
      }),
    });

    const json = await res.json();

    return json?.data?.updateUser ?? null;
  } catch (err) {
    console.log(err);
    return null;
  }
};

const deleteUser = async (id: number) => {
  try {
    const res = await fetch(`https://api.escuelajs.co/api/v1/users/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      return false;
    }

    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
};

const addUser = async (userData: Partial<User>) => {
  try {
    const res = await fetch("https://api.escuelajs.co/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          mutation AddUser($data: CreateUserDto!) {
            addUser(data: $data) {
              id
              name
              email
              avatar
              role
            }
          }
        `,
        variables: {
          data: userData,
        },
      }),
    });

    const json = await res.json();

    return json?.data?.addUser ?? null;
  } catch (err) {
    console.log(err);
    return null;
  }
};

export { getUsers, updateUser, deleteUser, addUser };
