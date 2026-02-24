import mongoose from "mongoose";

const DB_URL = process.env.DATABASE_URL;

if(!DB_URL) throw new Error("Database Url is not defined");

// Initialize the cached connection properly
const cached = global.mongoose || { conn: null, promise: null };

// Set the cached object on global if it doesn't exist

export const dbConnect = async () => {
    //Check if connection is present already
    if(cached.conn) return cached.conn;

    //Check if promise is present if not create a connection promise
    if(!cached.promise) {
        const opts = {
            maxPoolSize: 10, // number of connections 
            bufferCommands: true // to queue the commands if connection is not established like .save(), .find(), .update(), .delete()
        }
        cached.promise = mongoose.connect(DB_URL, opts)
        .then(() => mongoose.connection)
        .catch((err) => {
            throw new Error(err);
        })
    }

    try {
        //Wait for connection to be established
        cached.conn = await cached.promise;
    } catch (error) {
        //If connection fails, set promise to null and throw error
        cached.promise = null;
        throw error;
    }
    //Return the connection
    return cached.conn;
}

