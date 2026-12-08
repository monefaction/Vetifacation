import type { ReactNode } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function SecondaryButton({ href, children }: { href: string; children: ReactNode }) { return <Button asChild size="lg" variant="secondary"><Link href={href}>{children}</Link></Button>; }
