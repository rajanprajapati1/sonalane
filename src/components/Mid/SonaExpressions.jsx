'use client'
import React from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Stack,
  keyframes,
} from '@mui/material';

const VIBRANT_PINK = '#ff8595ff'; // The button color
const TEXT_COLOR = '#FFFFFF';


const scrollUp = keyframes`
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
`;

// --- Mock Data (Portrait Images) ---
const STORY_IMAGES = [
  "https://images.pexels.com/photos/6467618/pexels-photo-6467618.jpeg",
  "https://images.pexels.com/photos/28900494/pexels-photo-28900494.jpeg",
  "https://images.pexels.com/photos/7780677/pexels-photo-7780677.jpeg",
  "https://images.pexels.com/photos/2876035/pexels-photo-2876035.jpeg",
  "https://images.pexels.com/photos/17283506/pexels-photo-17283506.jpeg",
  "https://images.pexels.com/photos/34939382/pexels-photo-34939382.jpeg",
  "https://images.pexels.com/photos/34932299/pexels-photo-34932299.jpeg",
  "https://images.pexels.com/photos/34933676/pexels-photo-34933676.jpeg"
];

// --- Sub-Component: Marquee Column ---
const MarqueeColumn = ({ duration = '20s', offset = 0, reverse = false }) => {
  // We duplicate the array to create the seamless loop
  const content = [...STORY_IMAGES, ...STORY_IMAGES];

  return (
    <Box
      sx={{
        height: '100%',
        overflow: 'hidden', // Hides the parts scrolling off screen
        position: 'relative',
        maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 80%, transparent)', // Fade effect at top/bottom
        WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 80%, transparent)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2, // Space between images
          // The Animation Engine
          animation: `${scrollUp} ${duration} linear infinite`,
          willChange: 'transform', // Performance optimization
          '&:hover': {
            animationPlayState: 'paused' // Optional: Pause on hover
          }
        }}
      >
        {content.map((src, index) => (
          <Box
            key={index}
            component="img"
            src={src}
            alt="User Story"
            sx={{
              width: '100%',
              height: 'auto',
              borderRadius: '16px', // Rounded corners like screenshot
              objectFit: 'cover',
              aspectRatio: '9/16', // Portrait Ratio
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
              display: 'block'
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

// --- Main Component ---
const SonaExpressions = () => {

  return (
    <Box
      sx={{
        // bgcolor: DEEP_PURPLE,
        py: 8,
        position: 'relative',
        overflow: 'hidden',
        minHeight: '800px' // Adjust height as needed
      }}
    >

      {/* 1. BACKGROUND GRID (The Moving Columns) */}
      <Container maxWidth={false} sx={{ height: '700px', px: { xs: 2, md: 8 } }}>
        <Grid container spacing={2} sx={{ height: '100%' }}>

          {/* Column 1: Slow */}
          <Grid item size={{ xs: 3, md: 2 }} sx={{ height: '100%', display: { xs: 'none', md: 'block' } }}>
            <MarqueeColumn duration="45s" />
          </Grid>

          {/* Column 2: Medium (Visible on Mobile) */}
          <Grid item size={{ xs: 6, md: 2 }} sx={{ height: '100%' }}>
            <MarqueeColumn duration="35s" />
          </Grid>

          {/* Column 3: Fast (Visible on Mobile) */}
          <Grid item size={{ xs: 6, md: 2 }} sx={{ height: '100%' }}>
            <MarqueeColumn duration="25s" />
          </Grid>

          {/* Column 4: Slowest */}
          <Grid item size={{ xs: 3, md: 2 }} sx={{ height: '100%', display: { xs: 'none', md: 'block' } }}>
            <MarqueeColumn duration="50s" />
          </Grid>
          <Grid item size={{ xs: 3, md: 2 }} sx={{ height: '100%', display: { xs: 'none', md: 'block' } }}>
            <MarqueeColumn duration="45s" />
          </Grid>
          <Grid item size={{ xs: 3, md: 2 }} sx={{ height: '100%', display: { xs: 'none', md: 'block' } }}>
            <MarqueeColumn duration="45s" />
          </Grid>
        </Grid>
      </Container>

      {/* 2. FOREGROUND OVERLAY (Text & Button) */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          // Radial gradient to darken the center behind text so it's readable
          background: 'radial-gradient(circle, rgba(17,0,28,0.85) 0%, rgba(17,0,28,0.4) 60%, transparent 100%)',
          zIndex: 10,
          pointerEvents: 'none' // Allows clicking images if needed, but button needs pointer-events-auto
        }}
      >
        <Stack spacing={1} alignItems="center" sx={{ maxWidth: '700px', px: 2 }}>
          <Typography
            variant="h4"
            sx={{
              color: TEXT_COLOR,
              fontFamily: '"Playfair Display", serif',
              fontSize: { xs: '1.8rem', md: '2.5rem' }
            }}
          >
            SonaLane <Box component="span" sx={{ fontStyle: 'italic', color: '#E0AAFF' }}>Expressions</Box>
          </Typography>

          <Typography
            variant="h3"
            sx={{
              color: TEXT_COLOR,
              fontWeight: 700,
              fontSize: { xs: '1.5rem', md: '3rem' },
              lineHeight: 1.2,
              mb: 2
            }}
          >
            Share your #MySonaStory and win jewellery worth up to ₹15,000
          </Typography>

          <Box sx={{ pointerEvents: 'auto', mt: 4 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: VIBRANT_PINK,
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1rem',
                padding: '12px 32px',
                borderRadius: 25,
                textTransform: 'uppercase',
                '&:hover': {
                  backgroundColor: '#ff8595ff',
                }
              }}
            >
              Share Your Story
            </Button>
          </Box>
        </Stack>
      </Box>

    </Box>
  );
};

export default SonaExpressions;