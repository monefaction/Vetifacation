import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function PrimaryButton({ href, children }: { href: string; children: ReactNode }) { return <Button asChild size="lg"><Link href={href}>{children}</Link></Button>; }
