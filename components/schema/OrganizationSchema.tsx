import { organizationSchema } from "@/lib/seo/structured-data";
export default function OrganizationSchema(){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationSchema()).replace(/</g,"\\u003c")}}/>}
