import { authOptions } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import Video, { IVideo } from "@/models/Video";
import { getServerSession } from "next-auth/next";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const id = req.nextUrl.searchParams.get("id");
        
        try {
            await dbConnect();
        } catch (error) {
            return NextResponse.json({error}, {status: 500});
        }

        if (id) {
            // Get specific video by ID
            const video = await Video.findById({_id:id}).lean();
            if(!video) {
                return NextResponse.json({message: "No video found", video: null}, {status: 404});
            }
            return NextResponse.json({ video }, {status: 200});
        } else {
            // Get all videos
            const videos = await Video.find({}).sort({createdAt: -1}).lean();
            if(!videos || !videos.length) {
                return NextResponse.json({message: "No videos found", data: []}, {status: 404});
            }
            return NextResponse.json({ videos }, {status: 200});
        }
    } catch (error) {
        return NextResponse.json({error}, {status: 500});
    }
}

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if(!session) {
            return NextResponse.json({error: "Unauthorized"}, {status: 401});
        }  
        try {
            await dbConnect();
        } catch (error) {
            return NextResponse.json({error}, {status: 500});
        }
        const body : IVideo = await req.json();
        if(!body.title || !body.description || !body.url || !body.thumbnailUrl) {
            return NextResponse.json({error: "Missing required fields"}, {status: 400});
        }
        const newVideo = await Video.create({
            ...body,
            controls: body.controls ?? true,
            transformation: {
                width: 1920, height: 1080, quality: body.transformation?.quality ?? 100
            }
        });
        return NextResponse.json({message: "Video created successfully", data: newVideo}, {status: 201});
    } catch (error) {
        return NextResponse.json({error}, {status: 500});
    }
}
