"use client"
import Link, {LinkProps} from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'


interface TransitionalLinkProps extends LinkProps {
    children: React.ReactNode,
    href: string,
    className?: string,
}

function sleep(ms:number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
export default function TransitionalLink({
    children,
    href,
    ...props
}: TransitionalLinkProps ) {
    const router = useRouter();

    const handleTransition = async (e:React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        
        // run some exit animation
        // sleep for some time

        const body = document.querySelector("body");
        body?.classList.add('page-transition');
        // await sleep(500);

        router.push(href);
        // await sleep(500);
        body?.classList.remove('page-transition');


        // run some entry animation
    }   

  return (

    <Link 
    onClick={handleTransition}
    href={href} {...props}>{children}</Link>
  )
}
