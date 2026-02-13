const URL = "";

export async function getUserById(id:number) {
    const response = await fetch(URL +"/UserController?id="+id);
    return response.ok ? await response.json() : null;
}