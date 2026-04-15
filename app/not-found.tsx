"use client";

import Image from "next/image";
import computer from "@/public/computer.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OopsGlitch } from "@/components/oops-glitch";
import { BlurFade } from "@/components/effects/blur-fade";

export default function NotFound() {
  const pathname = usePathname();
  const currentPath = pathname || "/";

  return (
    <div className="flex items-center jsutify-center w-screen h-screen bg-neutral-950">
      <div className="relative z-10 flex min-h-full flex-1 gap-10 items-center justify-center">
        <div className="flex items-center gap-10 w-52">
          <BlurFade duration={2} y={0} initialBlur={10}>
            <Image src={computer} alt="" />
          </BlurFade>
        </div>
        <div className="flex flex-col gap-3">
          <BlurFade delay={0.2} duration={1.5} y={4} initialBlur={10}>
            <OopsGlitch className="font-redaction tracking-[-0.3px] text-5xl" />
          </BlurFade>
          <BlurFade delay={0.3} duration={1.5} y={4} initialBlur={10}>
            <p className="font-redaction text-neutral-200 text-xl">
              This page could not be found. Please try again later.
            </p>
          </BlurFade>
          <BlurFade delay={0.4} duration={1.5} y={4} initialBlur={10}>
            <p className="font-redaction text-sm text-muted-foreground">
              No route matches URL "{currentPath}"
            </p>
          </BlurFade>
          <BlurFade delay={0.5} duration={1.5} y={4} initialBlur={10}>
            <div className="flex">
              <Link href="/">
                <Button className="font-redaction" variant={"secondary"}>
                  Go home
                </Button>
              </Link>
            </div>
          </BlurFade>
        </div>
      </div>
    </div>
  );
}
