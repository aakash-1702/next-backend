import { NextResponse } from "next/server"

const users = [
    {
        name : "Akash",
        email: "dwivediakash1702@gmail.com",
        age:21
    }
]

export  async function GET({req} : {req:any}){
    return NextResponse.json({
        success : "true",
        data:users,
        status:200
    });
}