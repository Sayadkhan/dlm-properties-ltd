import * as React from "react"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
import ImageCarousel from "./ImageCarousel"

export function Hero() {
  return (
<div className="w-full max-w-screen mx-auto overflow-hidden">
  {/* <Carousel className="relative">
    <CarouselContent>
      {Array.from({ length: 5 }).map((_, i) => (
        <CarouselItem key={i} className="bg-gray-100 p-6 rounded">
          <div>
            <Image/>
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel> */}

  <><ImageCarousel/></>
</div>
  )
}
