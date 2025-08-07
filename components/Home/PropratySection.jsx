'use client';

import * as React from "react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { Button } from "@/components/ui/button"; // assuming you have a button component

const properties = [
  { id: 1, title: "Luxury Villa", category: "Residential", image: "https://images.pexels.com/photos/16064197/pexels-photo-16064197.jpeg" },
  { id: 2, title: "Modern Apartment", category: "Commercial", image: "https://images.pexels.com/photos/33339769/pexels-photo-33339769.jpeg" },
  { id: 3, title: "Beachside Bungalow", category: "Commercial", image: "https://images.pexels.com/photos/33337902/pexels-photo-33337902.jpeg" },
  { id: 4, title: "Country House", category: "Residential", image: "https://images.pexels.com/photos/33338697/pexels-photo-33338697.jpeg" },
  { id: 5, title: "Skyscraper Condo", category: "Commercial", image: "https://images.pexels.com/photos/33338667/pexels-photo-33338667.jpeg" },
];

const categories = ["All", "Residential", "Commercial"];

const PropratySection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProperties =
    selectedCategory === "All"
      ? properties
      : properties.filter((p) => p.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-[35%_65%] gap-8 items-center">
        {/* Left Column */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4">Explore Our Premium Property</h2>
          <p className="text-gray-600 text-base md:text-lg mb-6">
            Discover premium properties tailored for your dreams. Elegant design, prime location, and investment-ready opportunities.
          </p>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Right Column: Carousel */}
        <div className="w-full">
          <Carousel className="w-full">
            <CarouselContent className="-ml-2">
              {filteredProperties.map((property) => (
                <CarouselItem
                  key={property.id}
                  className="pl-2 md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-2">
                    <Card className="relative overflow-hidden hover:shadow-xl transition-shadow duration-300 rounded-md">
                      <CardContent className="p-0">
                        <Image
                          src={property.image}
                          alt={property.title}
                          width={300}
                          height={300}
                          className="w-full h-full object-cover aspect-square"
                        />
                        <div className="absolute bottom-3 left-3 bg-white/80 px-3 py-1 rounded-md shadow text-sm font-semibold text-gray-800 z-10">
                          {property.title}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default PropratySection;
