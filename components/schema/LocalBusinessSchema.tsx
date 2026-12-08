import { veterinaryBusinessSchema } from "@/lib/seo/structured-data";
export default function LocalBusinessSchema(){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(veterinaryBusinessSchema()).replace(/</g,"\\u003c")}}/>}
