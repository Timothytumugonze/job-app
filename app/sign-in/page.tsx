"use client"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from 'react';
import{signIn, signUp} from "@/lib/auth/auth-client"
import { useRouter } from 'next/navigation';

function signinPage() {


  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const router = useRouter();
  
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setLoading(true)

    try {
      
      const result  = await signIn.email({        
        password,
        email,

      });
      if (result.error) {
        setError(result.error.message ?? "Failed to sign up");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      
      setError("unexpected error occurred")
    } finally {
      
      setLoading(false);
    }

}
  
  return (
    <div className='flex min-h-[calc(100vh-4rem items-center justify-center bg-white p-4 )]'>
      
      <Card className='w-full max-w-md border-gray-200 shadow-lg'>

        <CardHeader className='space-y-1'>

          <CardTitle className='text-2xl font-bold text-black'>
            Sign In
          </CardTitle>
                
          <CardDescription className='text-gray-600' >
        create an account to start tracking your job application
        </CardDescription>

        </CardHeader>
        < form  onSubmit={handleSubmit }className='space-y-4'>
          <CardContent className='space-y-4'>

             {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {/* EMAIL */}

            <div className='space-y-2'>
              <label htmlFor='email' className='text-gray-700'>
                EMAIL
              </label>
              <Input
                id="email"
                type="text"
                placeholder='JohnPual@example.com'
                value={email}
                onChange={(e)=>setEmail(e.target.value)}

                required
             className='border-gray-300 focus:border-primary focus:ring-primary'             
              />
                            
            </div>

            {/* PASSWORD */}

            <div className='space-y-2'>
              <label htmlFor='password' className='text-gray-700' >
                PASSWORD    
            </label>
              <Input
                id="password"
                type="password"
                placeholder='John Pual'
                minLength={8}
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
  
                required
              className='border-gray-300 focus:border-primary focus:ring-primary'
              
              />
            </div>
          </CardContent>
          <CardFooter className='flex flex-col space-y-2'>
            
            <Button
              type="submit"
              className="w-full bg-primary 
              hover:bg-primary/50"
            disabled={loading}
            >
              
              { loading ? "signing in....": "Sign In"}

            </Button>

            <p className='text-sm text-center text-gray-600'>           
              Dont have an account? {" "}
              <Link
                href="/sign-up"
              className='text-medium text-primary hover:underline'
              >
                Sign Up

                </Link>
            </p>          
         </CardFooter>
        </form>
     </Card>
         
    </div>
  )
}

export default signinPage
