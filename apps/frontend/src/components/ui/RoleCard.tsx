import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface RoleCardProps {
  title: string;
  iconPath: string;
  href: string;
  buttonColor: string;
}

export const RoleCard: React.FC<RoleCardProps> = ({ title, iconPath, href, buttonColor }) => {
  return (
    <div className="flex flex-col items-center gap-3 md:gap-4 w-full sm:w-auto">
      {/* Contenedor del icono con ajuste responsivo */}
      <div className="w-28 h-28 md:w-40 md:h-40 relative flex justify-center items-center">
        <Image 
          src={iconPath} 
          alt={`Icono de ${title}`} 
          fill
          className="object-contain"
        />
      </div>
      {/* Botón de redirección */}
      <Link href={href} className="w-full sm:w-auto">
        <button 
          className={`w-full px-6 py-3 md:px-8 md:py-3 rounded-full text-white font-semibold text-base md:text-lg shadow-md transition-transform hover:scale-105 ${buttonColor}`}
        >
          {title}
        </button>
      </Link>
    </div>
  );
};