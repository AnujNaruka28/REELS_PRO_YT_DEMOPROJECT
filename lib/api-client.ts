import { IVideo } from "@/models/Video";


type VideoResponse = Omit<IVideo,"_id">;

interface Videos {
    videos: IVideo[];
}

export type FetchOptions = {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: VideoResponse;
    headers?: Record<string, string>;
}
class ApiClient {
    private async fetch<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {

        const {method = "GET", body , headers = {}} = options;
        const defaultHeaders = {
            "Content-Type": "application/json",
            ...headers
        }
        const response = await fetch(`/api${endpoint}`,{
            method,
            body: body ? JSON.stringify(body) : undefined,
            headers: defaultHeaders,
        });

        if(!response.ok) {
            throw new Error(await response.text());
        }
        return response.json();
    }

    async getVideos(): Promise<Videos> {
        return this.fetch<Videos>("/videos");
    }
    async getVideo(id: string): Promise<IVideo> {
        return this.fetch<IVideo>(`/videos/${id}`);
    }
    async createVideo(video: VideoResponse): Promise<VideoResponse> {
        return this.fetch<VideoResponse>("/videos", {method: "POST", body: video});
    }
};

export const apiClient = new ApiClient();