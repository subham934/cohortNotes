import { cookies } from "next/headers";

async function getCurrentUser(){
    let cookieStore = await cookies();

    let token = cookieStore.get("token")?.value;
}