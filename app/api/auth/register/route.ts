import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import User from "@/models/User";

export async function POST(req: NextRequest) {
    try {
        const {email,password,name} = await req.json();
        
        if(!email || !password || !name) {
            return NextResponse.json(
                { error : "Missing required fields"},
                { status: 400 });
        }

        // Connect to database with error handling
        try {
            await dbConnect();
        } catch (dbError) {
            console.error("Database connection error:", dbError);
            return NextResponse.json(
                { error: "Database connection failed" },
                { status: 500 }
            );
        }

        // Check if user exists
        try {
            const existingUser = await User.findOne({email});
            if(existingUser) {
                return NextResponse.json(
                    { error: "User already exists"},
                    { status: 400 }); 
            }
        } catch (findError) {
            console.error("User find error:", findError);
            return NextResponse.json(
                { error: "Database query failed" },
                { status: 500 }
            );
        }

        // Create user
        try {
            const user = await User.create({email,password,name});
            return NextResponse.json(
                { message: "User created successfully", data: user },
                { status: 201 }
            );
        } catch (createError) {
            console.error("User creation error:", createError);
            return NextResponse.json(
                { error: "Failed to create user" },
                { status: 500 }
            );
        }

    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json(
            { error: "Internal server error"},
            { status: 500 }
        );
    }
}