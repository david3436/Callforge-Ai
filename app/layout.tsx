import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = { title:"CallForge AI", description:"Create AI video-call style scenes", manifest:"/manifest.json", appleWebApp:{capable:true,statusBarStyle:"black-translucent",title:"CallForge"} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1"/><meta name="theme-color" content="#090d18"/><link rel="apple-touch-icon" href="/icon.svg"/></head><body>{children}</body></html>; }
