import api from "./api";

export async function getProfile() {
    const response = await api.get("/profile");

    return response.data;
}

export async function getUsers(){

    const response=
        await api.get("/users");

    return response.data;

}

export async function deleteUser(id){

    return api.delete(`/users/${id}`);

}
