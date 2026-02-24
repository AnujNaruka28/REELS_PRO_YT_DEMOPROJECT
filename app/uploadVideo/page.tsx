"use client"
import { useSession } from 'next-auth/react';
import FileUpload from '../components/FileUpload';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';


const UploadVideo = () => {

  const { data: session , status } = useSession();
  const router = useRouter();
  useEffect(() => {
    if(status === "unauthenticated") {
      // User is unauthenticated
      router.push("/login")
    }
    
  }, [status,router]);

  if(status === "loading") {
      // Show a loading spinner or message
      <div>Loading...</div>
    }
    if(!session) return null;

  return (
  
    <div>
      <h1>Upload Video</h1>
      <FileUpload
        onSuccess={(response) => console.log("Upload successful:", response)}
        onProgress={(progress) => console.log("Upload progress:", progress)}
        fileType="video"
      />
    </div>
  );
};

export default UploadVideo;