
"use client"

import React from 'react'
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {ArrowRight} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
export default function Tabs() {

    {/* {THE HEROS SECTION WITH TABS} */ }
 const[activeTab, setactiveTab]=useState("organise")

    return (
                <section className="border-t bg white py-16">

          <div className="container mx-auto px-4">

            <div className="mx-auto mx-w-6xl">
              
              <div className="flex gap-2 justify-center mb-8">
                <Button onClick={() => setactiveTab("organise")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors 
                  ${activeTab == "organise"
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-300"}`}>
                 
                  
                  Organise Applications</Button>

                <Button onClick={() => setactiveTab("hired")} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors 
                  ${activeTab == "hired"
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-300"}`}>
              
                Get Hired</Button>

                <Button onClick={() => setactiveTab("boards")}className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors 
                  ${activeTab == ""
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-300"}`}>
                 
                
                Manage Boards</Button>

              </div>

            </div>
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-200 shadow-xl">

              {activeTab == "organise" &&
                (<Image src="/hero1.jpg"
                alt="Organisation Application"
                
                width={1200}
                height={800}
              />)}
              {activeTab=="hired"&&(<Image src="/hero2.jpg"
                alt="Get Hired"
              
                width={1200}
                height={800}
              />)}
            {activeTab=="boards"&&(<Image src="/hero3.jpg"
              alt="Manage Boards"
              
            width={1200}
                        height={800}
              />)}
              </div>
             

          </div>
        </section>
    


)    
};

      

  
  

