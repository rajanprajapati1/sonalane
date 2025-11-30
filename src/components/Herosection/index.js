'use client'
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Stack,
  keyframes
} from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// --- Import Swiper styles ---
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

// --- Constants ---
const GOLD_ACCENT = '#F5E6E8';

const HERO_SLIDES = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1727784892009-f3cf06199b65?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    subtitle: "The Royal Edit",
    title: "Heritage Polki Sets",
    description: "Handcrafted specifically for the modern bride."
  },
  {
    id: 2,
    image: "https://images.pexels.com/photos/34933693/pexels-photo-34933693.jpeg",
    subtitle: "New Arrivals",
    title: "Timeless Diamonds",
    description: "Elegance that lasts forever, now available online."
  },
  {
    id: 3,
    image: "https://images.pexels.com/photos/20382092/pexels-photo-20382092.jpeg",
    subtitle: "Sona Signature",
    title: "The Gold Standard",
    description: "22K Pure Gold jewellery for your everyday luxury."
  }, {
    id: 4,
    image: "https://images.pexels.com/photos/9421388/pexels-photo-9421388.jpeg",
    subtitle: "Sona Signature",
    title: "The Gold Standard",
    description: "22K Pure Gold jewellery for your everyday luxury."
  }
];

// --- Animations ---
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const expandWidth = keyframes`
  from { width: 0%; }
  to { width: 100%; }
`;

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Box sx={{ position: 'relative', height: '85vh', width: '100%', overflow: 'hidden', bgcolor: '#000' }}>

      {/* 1. SWIPER COMPONENT */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        style={{ width: '100%', height: '100%' }}
      >
        {HERO_SLIDES.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <Box
              sx={{
                width: '100%',
                height: '100%',
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative'
              }}
            >
              {/* Dark Gradient Overlay for Text Readability */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%)',
                  zIndex: 1
                }}
              />

              {/* Text Content */}
              <Container maxWidth="xl" sx={{ height: '100%', position: 'relative', zIndex: 2 }}>
                <Stack
                  justifyContent="center"
                  sx={{
                    height: '100%',
                    maxWidth: '600px',
                    color: 'white',
                    pl: { xs: 2, md: 6 }
                  }}
                >
                  {/* We use the 'key' prop on Typography to force re-triggering animation on slide change */}
                  {activeIndex === index && (
                    <>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          color: GOLD_ACCENT,
                          letterSpacing: '3px',
                          textTransform: 'uppercase',
                          fontWeight: 600,
                          mb: 2,
                          animation: `${fadeInUp} 0.8s ease forwards`
                        }}
                      >
                        {slide.subtitle}
                      </Typography>

                      <Typography
                        variant="h1"
                        sx={{
                          fontFamily: '"Playfair Display", serif',
                          fontWeight: 700,
                          lineHeight: 1.1,
                          mb: 3,
                          fontSize: { xs: '2.5rem', md: '4.5rem' },
                          animation: `${fadeInUp} 0.8s ease 0.2s forwards`,
                          opacity: 0
                        }}
                      >
                        {slide.title}
                      </Typography>

                      <Typography
                        variant="body1"
                        sx={{
                          fontSize: '1.1rem',
                          mb: 5,
                          opacity: 0,
                          maxWidth: '450px',
                          color: '#e0e0e0',
                          animation: `${fadeInUp} 0.8s ease 0.4s forwards`
                        }}
                      >
                        {slide.description}
                      </Typography>

                      <Box
                        sx={{
                          opacity: 0,
                          animation: `${fadeInUp} 0.8s ease 0.6s forwards`
                        }}
                      >
                        <Button
                          variant="outlined"
                          endIcon={<ArrowForwardIosIcon sx={{ fontSize: '14px !important' }} />}
                          sx={{
                            color: 'white',
                            borderColor: 'white',
                            borderRadius: 0,
                            px: 4,
                            py: 1.5,
                            fontSize: '0.9rem',
                            letterSpacing: '1px',
                            '&:hover': {
                              borderColor: GOLD_ACCENT,
                              color: GOLD_ACCENT,
                              bgcolor: 'rgba(0,0,0,0.5)'
                            }
                          }}
                        >
                          Explore Collection
                        </Button>
                      </Box>
                    </>
                  )}
                </Stack>
              </Container>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 2. THE FLOATING ISLAND INDICATOR (Bottom Left) */}
      <Box
        sx={{
          position: 'absolute',
          bottom: { xs: '30px', md: '50px' },
          left: { xs: '20px', md: '60px' },
          zIndex: 10,
          backgroundColor: 'rgba(255, 255, 255, 0.1)', // Glassmorphism base
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          padding: '12px 20px',
          borderRadius: '30px',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
        }}
      >
        {/* Dynamic Slide Number */}
        <Typography
          variant="caption"
          sx={{
            color: 'white',
            fontWeight: 700,
            fontSize: '14px',
            fontFamily: 'monospace', // Technical luxury look
            width: '20px'
          }}
        >
          0{activeIndex + 1}
        </Typography>

        {/* The Indicators */}
        <Stack direction="row" spacing={1} alignItems="center">
          {HERO_SLIDES.map((_, idx) => (
            <Box
              key={idx}
              sx={{
                height: '4px',
                // If active, it's long. If not, it's a dot.
                width: activeIndex === idx ? '40px' : '8px',
                borderRadius: '4px',
                backgroundColor: activeIndex === idx ? GOLD_ACCENT : 'rgba(255,255,255,0.4)',
                // CSS Smooth Transition for the width change
                transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Optional: Internal progress bar animation for active slide */}
              {activeIndex === idx && (
                <Box
                  sx={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#fff',
                    opacity: 0.5,
                    animation: `${expandWidth} 5s linear` // Matches autoplay delay
                  }}
                />
              )}
            </Box>
          ))}
        </Stack>

        {/* Total Count */}
        <Typography
          variant="caption"
          sx={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: '12px',
            fontFamily: 'monospace'
          }}
        >
          / 0{HERO_SLIDES.length}
        </Typography>
      </Box>

    </Box>
  );
};

export default HeroSection;