import React from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

export const Header: React.FC = () => {
    return (
        <header className="bg-transparent backdrop-blur-sm border-b border-white/10 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = '';}} className="text-xl md:text-2xl font-bold text-gray-200 tracking-tight flex items-center gap-3">
                   <ShieldCheckIcon />
                    <span>Gerçeklik Kalkanı</span>
                </a>
            </div>
        </header>
    );
};