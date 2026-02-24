"use client" // This component must be a client component

import { ImageKitProvider } from "@imagekit/next";
import { SessionProvider  } from "next-auth/react";

// UploadExample component demonstrates file uploading using ImageKit's Next.js SDK.
const Providers = ({children}: {children: React.ReactNode}) => {

    return (

        <SessionProvider>
            <ImageKitProvider urlEndpoint={process.env.NEXT_PUBLIC_URL_ENDPOINT as string}>
                {children}
            </ImageKitProvider>
        </SessionProvider>
    );
};

export default Providers;

