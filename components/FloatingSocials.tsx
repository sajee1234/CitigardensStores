import React from 'react';
import { Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

export const FloatingSocials: React.FC = () => {
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-4 animate-fade-in-left delay-500">
        <SocialLink 
            href="https://www.facebook.com/citigardenstores" 
            color="bg-[#1877F2] hover:bg-[#166fe5]" 
            icon={<Facebook className="h-5 w-5" />} 
            label="Facebook" 
        />
        <SocialLink 
            href="https://www.instagram.com/citigardenstores" 
            color="bg-[#E4405F] hover:bg-[#d63c59]" 
            icon={<Instagram className="h-5 w-5" />} 
            label="Instagram" 
        />
        <SocialLink 
            href="https://twitter.com/citigardenstores" 
            color="bg-[#1DA1F2] hover:bg-[#1a94da]" 
            icon={<Twitter className="h-5 w-5" />} 
            label="Twitter" 
        />
        <SocialLink 
            href="https://wa.me/94771234567" 
            color="bg-[#25D366] hover:bg-[#20bd5a]" 
            icon={<MessageCircle className="h-5 w-5" />} 
            label="WhatsApp" 
        />
    </div>
  );
};

interface SocialLinkProps {
    href: string;
    color: string;
    icon: React.ReactNode;
    label: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ href, color, icon, label }) => (
    <a 
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${color} text-white p-3 rounded-full shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-300 relative group flex items-center justify-center w-12 h-12`}
        aria-label={label}
    >
        {icon}
        {/* Tooltip Label */}
        <span className="absolute left-full ml-3 px-3 py-1.5 bg-charcoal-900 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-md">
            {label}
            {/* Tiny arrow pointing left */}
            <span className="absolute top-1/2 right-full -mt-1 -mr-1 border-4 border-transparent border-r-charcoal-900"></span>
        </span>
    </a>
);