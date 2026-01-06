'use client';

import React from 'react';

interface CRTEffectProps {
    children: React.ReactNode;
}

export function CRTEffect({ children }: CRTEffectProps) {
    return (
        <div className="crt-effect min-h-screen w-full relative">
            {children}
        </div>
    );
}
