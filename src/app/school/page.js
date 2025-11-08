"use client";
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function School(){
    const { t } = useTranslation();
        
    
    return(
        <div className='h-screen flex items-center bg-[#603494] justify-center'>
            <h2 className='text-4xl font-bold text-white'>{t('coming_soon')}!</h2>
        </div>
    )
}
