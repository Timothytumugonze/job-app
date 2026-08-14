"client"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function page() {
  return (
    <div className='flex min-h-[calc(100vh-4rem items-center justify-center bg-white p-4 )]'>
      
      <Card className='w-full max-w-md border-gray-200 shadow-lg'>

        <CardHeader className='space-y-1'>

          <CardTitle className='text-2xl font-bold text-black'>
            Sign Up
          </CardTitle>
                
          <CardDescription className='text-gray-600' >
        create an account to start tracking your job application
        </CardDescription>

        </CardHeader>
        <form className='space-y-4'>
          <CardContent className='space-y-4'>

            <div className='spaca-y-2'>
              <label htmlFor='name' className='text-gray-700'>Name</label>
              <Input
                id="name"
                type="text"
                placeholder='John Pual'
                required
              className='border-gray-300 focus:border-primary focus:ring-primary'
              />
            </div>
            
            <div className='space-y-2'>
              <label htmlFor='email' className='text-gray-700'>
                EMAIL</label>
              <Input
                id="email"
                type="text"
                placeholder='JohnPual@example.com'
                required />
            </div>

            <div>
              <label htmlFor='password'>PASSWORD</label>
              <Input
                id="password"
                type="password"
                placeholder='John Pual'
                minLength={8}
                required />
            </div>
          </CardContent>
          <CardFooter>
            
            <Button type="submit">Sign Up </Button>

            <p>           
            Already have an account! <Link href="/sign-in"  >Sign In</Link>
            </p>          
         </CardFooter>
        </form>
     </Card>
         
    </div>
  )
}

export default page
