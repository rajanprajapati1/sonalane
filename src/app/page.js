import HeroSection from '@/components/Herosection'
import SonaLaneMidSection from '@/components/Mid'
import { Box } from '@mui/material'
import React from 'react'

const page = () => {
  return (
    <>
      <Box
        sx={{
          width: '100%',
          minHeight: '100vh'
        }}>
        <HeroSection />
        <SonaLaneMidSection />
      </Box>
    </>
  )
}

export default page