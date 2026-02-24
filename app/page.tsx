"use client";

// import Image from "next/image";
// import { Navbar } from "./components/Navbar";
import { VideoContainer } from "./components/VideoContainer";

export default function Home() {
  return (
    <div className="w-screen h-fit flex flex-col">
      <VideoContainer />
    </div>
  );
}
