"use client" // This component must be a client component

import { apiClient } from "@/lib/api-client";
import { upload } from "@imagekit/next";
import { useState } from "react";


interface FileUploadProps {
    onSuccess : (response: unknown) => void,
    onProgress : (progress: number) => void,
    fileType : "image" | "video"
}
// UploadExample component demonstrates file uploading using ImageKit's Next.js SDK.
const FileUpload = ({onSuccess, onProgress, fileType} : FileUploadProps) => {
    const [uploading, setUploading] = useState<boolean>(false);
    const [error,setError] = useState<string | null>(null);
    const [progress, setProgress] = useState<number>(0);
    const validFile = (file: File) => {
        if(fileType === "video") {
            if (!file.type.startsWith("video/")) {
                console.log(file)
                setError("Please upload a valid video file");
                return false;
            }
        }
        if(file.size > 100 * 1024 *1024) {
            setError("File size exceeds 100MB");
            return false;
        }
        return true;
    }
    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {

        
        const file = e.target.files?.[0];
        if (!file || !validFile(file) ) return;
        // Retrieve authentication parameters for the upload.
        let authParams;
        try {
            authParams = await fetch("/api/auth/imagekit-auth");
            authParams = await authParams.json();
            console.log(authParams);
        } catch (authError) {
            console.error("Failed to authenticate for upload:", authError);
            return;
        }

        // Call the ImageKit SDK upload function with the required parameters and callbacks.
        try {
            setUploading(true);
            const uploadResponse = await upload({
                expire: authParams.imagekitAuthParams.expire,
                token: authParams.imagekitAuthParams.token,
                signature: authParams.imagekitAuthParams.signature,
                publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY! as string,
                file,
                fileName: file.name,
                onProgress: (event) => {
                    if(event.lengthComputable && onProgress){
                        const percent = (event.loaded / event.total) * 100;
                        onProgress(Math.round(percent));
                        setProgress(Math.round(percent));
                    }
                },
            });
            onSuccess(uploadResponse);
            console.log("Upload response:", uploadResponse);
            const videoToUpload = await apiClient.createVideo({
                title: file.name,
                description: "Uploaded via FileUpload component",
                url: uploadResponse?.url as string,
                thumbnailUrl: uploadResponse?.url as string
            });
            console.log("Video to upload:", videoToUpload);
        } catch (error) {
            console.error("Upload error:", error);
            setError("Failed to upload file. Please try again.");
        } finally{
            setUploading(false);
            // e.currentTarget.value = ""; // Reset the file input
        }
    };

    return (
        <>
            <input type="file" onChange={handleFileUpload}/>
            <br />
            {
                uploading &&
                <div>
                    <p>Uploading...</p>
                    <progress value={progress} max={100} />
                </div>
                
            }
            {
                error && <p> {error}</p>
            }
        </>
    );
};

export default FileUpload;