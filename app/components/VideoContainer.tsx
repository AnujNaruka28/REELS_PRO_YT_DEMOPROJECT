"use client";

import { apiClient } from "@/lib/api-client";
import { IVideo } from "@/models/Video";
import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";

interface Videos {
    videos : IVideo[]
}

export const VideoContainer = () => {
    const [videos, setVideos] = useState<IVideo[]>([]);
    const [loading, setLoading] = useState(false);
    console.log(videos);
    useEffect(() => {
        const fetchVideos = async () => {
            setLoading(true);
            try {
                const response = await apiClient.getVideos() as Videos;
                setVideos(response.videos);
            } catch (error) {
                console.error("Error fetching videos:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, []);
    
    return (
        <div className="w-full h-full p-4">
            {loading ? (
                <div className="flex justify-center items-center h-full">
                    Loading...
                </div>
            ) : videos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {videos.map((video) => (
                        <VideoCard key={video._id?.toString()} video={video} />
                    ))}
                </div>
            ) : (
                <div className="col-span-full text-center py-12">

                    <p className="text-base-content/70">
                        No videos available
                    </p>
                </div>
            )}
        </div>
    );
};