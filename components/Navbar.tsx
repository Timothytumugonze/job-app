import { Briefcase, Link2 } from 'lucide-react'
import Link from 'next/link';
import { Button } from "@/components/ui/button";


export default function Navbar() {
    return (
        <nav className='border-b border-gray-200 bg-white '>
            <div className='container mx-auto flex h-16 items-center px-4 justify-between'>
            <Link href="" className="flex item center gap-2 font-semibold  space-x-2 text-primary">
        
            <Briefcase />
                Job Tracker  
                </Link>
                
                <div className='flex items-center gap-4'>

                    <Link href="/sign-in" >
                       <Button  variant="ghost" className="text-gray-700 hover:text-black">log In</Button>
                    </Link>


                    <Link href="/sign-up">
                     <Button className="bg-primary hover:bg-primary/90">start for free</Button>
                
                    </Link>
                </div>
            </div>
           </nav>
    );
}
 
 