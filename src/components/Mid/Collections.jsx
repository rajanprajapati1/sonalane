'use client'
import React, { useState } from 'react';
import {
 Box,
 Container,
 Typography,
 Tabs,
 Tab,
 Button,
 Stack,
 IconButton,
 Fade
} from '@mui/material';
import { ArrowForwardIos, ArrowBackIosNew } from '@mui/icons-material';

// --- Swiper Imports ---
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

// --- Constants & Styles ---
const BTN_COLOR = '#F5E6E8'; // The soft pink color from the footer button
const TEXT_BLACK = '#1A1A1A';

// --- Mock Data ---
const COLLECTION_DATA = {
 0: [ // D'ORO Collection
  {
   id: "11418",
   name: "Gold earrings with topazes and opals - Victorian Collection",
   price: 1495.0,
   img: "https://cdn.img.yes.pl/GZ20159-ZC000-TPGPLX-000/web/GZ20159-ZC000-TPGPLX-000-1.jpg"
  },
  {
   id: "11415",
   name: "Gold earrings - circles",
   price: 139.0,
   img: "https://cdn.img.yes.pl/JZ20983-Z0000-000000-000/web/JZ20983-Z0000-000000-000-1.jpg"
  },
  {
   id: "11405",
   name: "White gold earrings with cubic zirconias",
   price: 142.0,
   img: "https://cdn.img.yes.pl/KZ15926-BB000-CRW000-000/web/KZ15926-BB000-CRW000-000-1.jpg"
  },
  {
   id: "11399",
   name: "Gold earrings - circles",
   price: 82.0,
   img: "https://cdn.img.yes.pl/JY20974-Z0000-000000-000/web/JY20974-Z0000-000000-000-1.jpg"
  },
  {
   id: "10812",
   name: "Gold earrings- circles",
   price: 259.0,
   img: "https://cdn.img.yes.pl/JY20580-Z0000-000000-000/web/JY20580-Z0000-000000-000-1.jpg"
  }
 ],
 1: [ // RINGS Collection
  {
   id: "11411",
   name: "Gold ring with diamonds",
   price: 0, // price missing (variant 58036 not provided)
   img: "https://cdn.img.yes.pl/PZ20889-ZBD00-DIW000-D09/web/PZ20889-ZBD00-DIW000-D09-1.jpg"
  },
  {
   id: "11406",
   name: "Gold ring with diamond",
   price: 0, // variant 57995 price not included
   img: "https://cdn.img.yes.pl/PZ20893-ZBD00-DIW000-D02/web/PZ20893-ZBD00-DIW000-D02-1.jpg"
  },
  {
   id: "11403",
   name: "Three-tone gold ring with diamond",
   price: 0, // variant 57930 price missing
   img: "https://cdn.img.yes.pl/PZ15194-TB000-DIW000-F05/web/PZ15194-TB000-DIW000-F05-1.jpg"
  },
  {
   id: "11402",
   name: "Gold ring with diamonds",
   price: 0, // variant 57878 price missing
   img: "https://cdn.img.yes.pl/PZ20891-ZBD00-DIW000-D03/web/PZ20891-ZBD00-DIW000-D03-1.jpg"
  },
  {
   id: "11401",
   name: "Gold ring with diamond",
   price: 0, // variant 57852 not included
   img: "https://cdn.img.yes.pl/PZ20897-ZBD00-DIW000-D05/web/PZ20897-ZBD00-DIW000-D05-1.jpg"
  },
  {
   id: "11390",
   name: "Gold ring with emerald and diamonds",
   price: 0, // variant 57815 price missing
   img: "https://cdn.img.yes.pl/PZ21170-Z0000-SMZDIW-E02/web/PZ21170-Z0000-SMZDIW-E02-1.jpg"
  },
  {
   id: "10808",
   name: "Gold ring with diamond",
   price: 0, // variant 56767 missing
   img: "https://cdn.img.yes.pl/PY21153-ZB000-DIW000-F10/web/PY21153-ZB000-DIW000-F10-1.jpg"
  },
  {
   id: "10798",
   name: "White gold ring with blue topaz - Poem",
   price: 0, // variant 56702 missing
   img: "https://cdn.img.yes.pl/PZ18616-BB000-TPD000-000/web/PZ18616-BB000-TPD000-000-1.jpg"
  },
  {
   id: "10792",
   name: "White gold ring with diamond",
   price: 0, // variant 56666 missing
   img: "https://cdn.img.yes.pl/PZ18376-BBD00-DIW000-E05/web/PZ18376-BBD00-DIW000-E05-1.jpg"
  },
  {
   id: "10774",
   name: "Gold ring with grooves",
   price: 0, // variant 56624 missing
   img: "https://cdn.img.yes.pl/PY21007-Z0I00-000000-000/web/PY21007-Z0I00-000000-000-1.jpg"
  },
  {
   id: "10769",
   name: "Gold ring - open - La Prima Shine",
   price: 0, // variant 57083 missing
   img: "https://cdn.img.yes.pl/PY21011-Z0D00-000000-000/web/PY21011-Z0D00-000000-000-1.jpg"
  },
  {
   id: "10766",
   name: "Gold ring with grooves",
   price: 0, // variant 56593 missing
   img: "https://cdn.img.yes.pl/PY21006-Z0I00-000000-000/web/PY21006-Z0I00-000000-000-1.jpg"
  },
  {
   id: "10617",
   name: "Gold ring with pearl mass",
   price: 0, // variant 55929 missing
   img: "https://cdn.img.yes.pl/PY20581-Z0000-MPA000-000/web/PY20581-Z0000-MPA000-000-1.jpg"
  },
  {
   id: "10608",
   name: "Gold ring with black diamond  - Valentine",
   price: 0, // variant 55900 missing
   img: "https://cdn.img.yes.pl/PZ12801-Z0000-DIO000-X33/web/PZ12801-Z0000-DIO000-X33-1.jpg"
  }
 ],
 2: [
  {
   id: "10763",
   name: "Gold necklace with grooves - teardrop",
   price: 0,
   img: "https://cdn.img.yes.pl/NY21004-Z0I42-000000-000/web/NY21004-Z0I42-000000-000-1.jpg"
  },
  {
   id: "10748",
   name: "Gold necklace with cubic zirconia - circle",
   price: 0,
   img: "https://cdn.img.yes.pl/NY20987-Z0042-CRW000-000/web/NY20987-Z0042-CRW000-000-1.jpg"
  },
  {
   id: "10744",
   name: "Gold necklace with pearls - Pearls",
   price: 0,
   img: "https://cdn.img.yes.pl/NY20964-Z0045-PSA000-000/web/NY20964-Z0045-PSA000-000-1.jpg"
  },
  {
   id: "10707",
   name: "Gold necklace - ball - La Prima Shine",
   price: 0,
   img: "https://cdn.img.yes.pl/NY20946-Z0D42-000000-000/web/NY20946-Z0D42-000000-000-1.jpg"
  },
  {
   id: "10603",
   name: "Gold necklace with diamonds",
   price: 0,
   img: "https://cdn.img.yes.pl/NZ20558-ZBD45-DIW000-F16/web/NZ20558-ZBD45-DIW000-F16-1.jpg"
  },
  {
   id: "10574",
   name: "Gold necklace with diamonds",
   price: 0,
   img: "https://cdn.img.yes.pl/NY20742-Z0045-DIW000-E09/web/NY20742-Z0045-DIW000-E09-1.jpg"
  },
  {
   id: "10554",
   name: "Gold necklace - bead - La Prima",
   price: 0,
   img: "https://cdn.img.yes.pl/NY20688-Z0D45-000000-000/web/NY20688-Z0D45-000000-000-1.jpg"
  },
  {
   id: "10551",
   name: "Gold tie necklace with malachite",
   price: 0,
   img: "https://cdn.img.yes.pl/NZ19844-Z0045-MLZ000-000/web/NZ19844-Z0045-MLZ000-000-1.jpg"
  },
  {
   id: "10541",
   name: "Gold necklace - beads - La Prima Shine",
   price: 0,
   img: "https://cdn.img.yes.pl/NY20689-Z0D45-000000-000/web/NY20689-Z0D45-000000-000-1.jpg"
  },
  {
   id: "10497",
   name: "Gold necklace with diamond - YES illusion",
   price: 0,
   img: "https://cdn.img.yes.pl/NZ20643-ZBD45-DIW000-D01/web/NZ20643-ZBD45-DIW000-D01-1.jpg"
  },
  {
   id: "10486",
   name:
    "Silver necklace with synthetic corundum and cubic zirconias - heart - Scarlet Dream",
   price: 0,
   img: "https://cdn.img.yes.pl/NS54606-BB047-INICRW-000/web/NS54606-BB047-INICRW-000-1.jpg"
  },
  {
   id: "10464",
   name: "Gold necklace - beads - La Prima",
   price: 0,
   img: "https://cdn.img.yes.pl/NY20582-Z0042-000000-000/web/NY20582-Z0042-000000-000-1.jpg"
  }
 ]
};

// --- Sub-Component: Product Card ---
const ProductCard = ({ item }) => (
 <Box sx={{
  textAlign: "center",
  cursor: "pointer",
  transition: "all 0.25s ease",
  boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  py: 2
 }}
 >
  <Box
   sx={{
    bgcolor: '#F9F9F9', // Subtle grey background for image area
    mb: 3,
    overflow: 'hidden',
    position: 'relative',
    aspectRatio: '1/1'
   }}
  >
   <Box
    component="img"
    src={item.img}
    alt={item.name}
    sx={{
     width: '100%',
     height: '100%',
     objectFit: 'contain',
     transition: 'transform 0.4s ease',
     '&:hover': { transform: 'scale(1.05)' }
    }}
   />
  </Box>
  <Stack spacing={1}>
   <Typography
    variant="body2"
    sx={{
     textTransform: "uppercase",
     letterSpacing: "1px",
     fontSize: "0.75rem",
     fontWeight: 500,
     color: TEXT_BLACK,
     whiteSpace: "nowrap",
     overflow: "hidden",
     textOverflow: "ellipsis",
    }}
   >
    {item.name}
   </Typography>

   <Typography
    variant="body2"
    sx={{
     color: '#777',
     fontSize: '0.9rem',
     letterSpacing: '0.5px'
    }}
   >
    {item.price}
   </Typography>
  </Stack>
 </Box>
);

// --- Main Component ---
const DiscoverCollection = () => {
 const [tabValue, setTabValue] = useState(0);

 const handleTabChange = (event, newValue) => {
  setTabValue(newValue);
 };

 return (
  <Box sx={{ py: 10, bgcolor: 'white', position: 'relative' }}>
   <Container maxWidth="xl">

    {/* 1. Header & Tabs */}
    <Stack alignItems="center" spacing={4} sx={{ mb: 8 }}>
     <Typography
      variant="caption"
      sx={{
       letterSpacing: '3px',
       color: '#666',
       textTransform: 'uppercase',
       fontSize: '0.7rem'
      }}
     >
      Discover Our Collections
     </Typography>

     <Tabs
      value={tabValue}
      onChange={handleTabChange}
      centered
      TabIndicatorProps={{
       sx: { backgroundColor: TEXT_BLACK, height: '1.5px' }
      }}
      sx={{
       '& .MuiTab-root': {
        fontFamily: 'inherit',
        fontSize: '1rem',
        fontWeight: 500,
        letterSpacing: '2px',
        color: '#999',
        mx: 2,
        '&.Mui-selected': { color: TEXT_BLACK },
       }
      }}
     >
      <Tab label="Earrings" disableRipple />
      <Tab label="Rings" disableRipple />
      <Tab label="Necklaces" disableRipple />
     </Tabs>
    </Stack>

    {/* 2. Swiper Section */}
    <Box sx={{ position: 'relative', px: { xs: 0, md: 4 } }}>

     {/* Custom Navigation Button (Right Side) */}
     <IconButton
      className="custom-swiper-next"
      sx={{
       position: 'absolute',
       right: 0,
       top: '40%',
       zIndex: 10,
       bgcolor: '#333',
       color: 'white',
       width: '40px',
       height: '40px',
       display: { xs: 'none', md: 'flex' },
       '&:hover': { bgcolor: 'black' }
      }}
     >
      <ArrowForwardIos sx={{ fontSize: '14px', ml: 0.5 }} />
     </IconButton>

     <Fade in={true} key={tabValue} timeout={500}>
      <Box>
       <Swiper
        modules={[Navigation, Autoplay]}
        navigation={{
         nextEl: '.custom-swiper-next',
         prevEl: null // Hiding prev button to match design exactly
        }}
        spaceBetween={30}
        slidesPerView={1.2} // Show a bit of the next slide on mobile
        breakpoints={{
         640: { slidesPerView: 2.2 },
         1024: { slidesPerView: 4 }
        }}
        style={{ paddingBottom: '20px' }}
       >
        {COLLECTION_DATA[tabValue].map((item) => (
         <SwiperSlide key={item.id}>
          <ProductCard item={item} />
         </SwiperSlide>
        ))}
       </Swiper>
      </Box>
     </Fade>
    </Box>

    {/* 3. Footer Button */}
    <Box sx={{ textAlign: 'center', mt: 8 }}>
     <Button
      disableElevation
      variant="contained"
      sx={{
       backgroundColor: BTN_COLOR,
       color: TEXT_BLACK,
       borderRadius: 0,
       px: 6,
       py: 1.5,
       letterSpacing: '2px',
       fontSize: '0.8rem',
       fontWeight: 500,
       '&:hover': {
        backgroundColor: '#eadddf', // Slightly darker pink on hover
       }
      }}
     >
      VIEW COLLECTION
     </Button>
    </Box>

   </Container>
  </Box>
 );
};

export default DiscoverCollection;