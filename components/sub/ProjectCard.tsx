import Image from "next/image";
import React from "react";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import Link from "next/link";

interface Props {
  src: string;
  title: string;
  description: string;
  link: string;
}

const ProjectCard = ({ src, title, description, link }: Props) => {
  return (
    <Link href={link} passHref>
      <CardSpotlight className="h-full cursor-pointer group relative" radius={500} color="rgba(255, 255, 255, 0.1)">
        <div className="relative overflow-hidden rounded-md h-full">
          <div className="relative w-full aspect-[16/9] overflow-hidden">
            <Image
              src={src}
              alt={title}
              fill
              className="object-cover"
            />
          </div>

          <div className="relative p-6">
            <h1 className="text-2xl font-semibold text-white">{title}</h1>
            <p className="mt-2 text-gray-300">{description}</p>
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="bg-white text-black font-bold py-2 px-4 rounded hover:bg-violet-500 hover:text-white transition-colors duration-300">
              View Project
            </button>
          </div>
        </div>
      </CardSpotlight>
    </Link>
  );
};

export default ProjectCard;
