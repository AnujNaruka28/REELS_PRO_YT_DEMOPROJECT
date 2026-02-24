import { NextAuthOptions } from 'next-auth';
import  CredentialsProvider from "next-auth/providers/credentials";
import { dbConnect } from "./db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email", placeholder: "jsmith@example.com" },
                password: {label: "Password","type":"password"}
            },
            async authorize(credentials) {

                if(!credentials?.email || !credentials?.password) throw new Error("Missing email or password");

                try {
                    await dbConnect();
                    const user = await User.findOne({email: credentials.email});
                    if(!user) throw new Error("User not found");
                    const isVaild = await bcrypt.compare(credentials.password,user.password);
                    if(!isVaild) throw new Error("Invalid credentials");

                    return {
                        id:user._id.toString(),
                        email:user.email
                    }; 
                
                } catch (error) {
                    throw error;
                }
            }
        })
    ],
    callbacks:{
        async jwt({token, user}) {
            if(user) token.id = user.id;
            return token;
        },
        async session({session, token}) {
            if(session.user) session.user.id = <string>token.id;
            return session;
        }
    },
    pages: {
        signIn:"/login",
        error:"/login",
    },
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60,
    },
    secret: process.env.NEXTAUTH_SECRET,
}