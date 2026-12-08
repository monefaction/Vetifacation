import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
export default function robots(): MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/",disallow:["/admin","/cms","/dashboard","/api/admin","/api/cms"]},sitemap:new URL("/sitemap.xml",siteConfig.url).toString()}}
