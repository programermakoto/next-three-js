"use client"
import { BtnList } from '@/app/data'
import React from 'react'

const Navigation = () => {
  const angleIncrement = 360 / BtnList.length;
  return (
   <div className=' w-full fixed h-screen flex items-center justify-center'>
     <div className=' w-[40vw] h-[40vw] relative '>
      {
        BtnList.map((btn, index) => {
          const angleRad = (index * angleIncrement * Math.PI) / 180;
          const radius = "20vw";
          const x = `calc(${radius} * ${Math.cos(angleRad)})`;
          const y = `calc(${radius} * ${Math.sin(angleRad)})`;
          return (
            <button
              key={index}
              className='absolute px-4 py-2 rounded-md bg-foreground text-background hover:bg-accent hover:text-background transition-colors duration-200'
              style={{ left: `calc(50% + ${x})`, top: `calc(50% + ${y})`, transform: 'translate(-50%, -50%)' }}
            >
              {btn.label}
            </button>
          )
        })
      }
    </div>
   </div>
  )
}

export default Navigation