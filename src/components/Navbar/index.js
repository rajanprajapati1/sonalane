'use client'
import React from 'react';
import {
 AppBar,
 Box,
 Toolbar,
 Typography,
 Container,
 Grid,
 Stack,
 InputBase,
 Divider,
 Link,
 CssBaseline
} from '@mui/material';
import {
 Search as SearchIcon,
 Place as PlaceIcon,
 CalendarToday as CalendarIcon,
 PersonOutline as PersonIcon,
 FavoriteBorder as FavoriteIcon,
 ShoppingBagOutlined as BagIcon,
 KeyboardArrowRight as ArrowRightIcon
} from '@mui/icons-material';

// --- Constants & Theme Styles ---
const BG_COLOR = '#F5E6E8';
// Mock Data to replicate the screenshots exactly
const MENU_DATA = {
 "High Jewellery": {
  columns: [
   {
    title: "The Royal Collection",
    items: ["Polki Sets", "Kundan Bridal", "Jadau Masterpieces", "Temple Jewellery", "Antique Gold", "Heirloom Pieces"]
   },
   {
    title: "Precious Gemstones",
    items: ["Burmese Rubies", "Colombian Emeralds", "Kashmir Sapphires", "Navratna Sets", "Pearl Strings"]
   },
   {
    title: "Categories",
    items: ["Chokers", "Rani Haars", "Chandbalis", "Maang Tikkas", "Hathphool", "Waist Belts (Kamarband)"]
   }
  ],
  image: {
   src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
   title: "The Sona Royal Edit",
   link: "View the Collection >"
  }
 },
 "Diamonds": {
  columns: [
   {
    title: "Shop by Shape",
    items: ["Round Brilliant", "Princess Cut", "Oval", "Emerald Cut", "Pear", "Marquise", "Cushion", "Heart"]
   },
   {
    title: "Diamond Jewellery",
    items: ["Solitaire Rings", "Tennis Bracelets", "Diamond Studs", "Eternity Bands", "Nose Pins", "Mangalsutras"]
   },
   {
    title: "Collections",
    items: ["Sona Signature", "Daily Wear Diamonds", "Office Elegance", "Cocktail Rings", "Party Wear"]
   }
  ],
  image: {
   src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop",
   title: "Forever Brilliance",
   link: "Shop Diamonds >"
  }
 },
 "Gold": {
  columns: [
   {
    title: "Purity",
    items: ["24K Gold Coins", "22K Plain Gold", "18K Rose Gold", "18K White Gold", "Platinum & Gold Fusion"]
   },
   {
    title: "Chains & Mangalsutras",
    items: ["Daily Wear Chains", "Heavy Rudraksha Chains", "Traditional Mangalsutras", "Modern Bracelets", "Gold Bangles"]
   },
   {
    title: "Earrings",
    items: ["Jhumkas", "Studs", "Drops", "Hoops", "Sui Dhaga", "Ear Cuffs"]
   }
  ],
  image: {
   src: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop",
   title: "The Golden Glow",
   link: "Explore Gold >"
  }
 },
 "Wedding": {
  columns: [
   {
    title: "For the Bride",
    items: ["Complete Bridal Sets", "Engagement Rings", "Churas & Kaliras", "Nath (Nose Rings)", "Anklets (Payal)"]
   },
   {
    title: "For the Groom",
    items: ["Sherwani Buttons", "Gold Chains", "Platinum Bands", "Bracelets", "Kalgi & Brooches"]
   },
   {
    title: "Gifting",
    items: ["Shagun Coins", "Bridesmaid Gifts", "Family Sets", "Trousseau Packaging"]
   }
  ],
  image: null // Text only layout
 }
};


const NAV_LINKS = [
 "New Arrivals",
 "High Jewellery",
 "Diamonds",
 "Gold",
 "Wedding",
 "Gemstones",
 "Gifts",
 "Collections"
];

// --- Sub-Components ---

// 1. The Turquoise Top Bar
const TopNotificationBar = () => (
 <Box
  sx={{
   backgroundColor: BG_COLOR,
   color: '#000',
   textAlign: 'center',
   py: 1,
   fontSize: '0.8rem',
   position: 'relative',
   display: 'flex',
   justifyContent: 'center',
   alignItems: 'center',
   cursor: 'pointer'
  }}
 >
  <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '13px' }}>
   Need help finding the perfect gift? Our Client Care Team are at your service.
   <Link href="#" color="inherit" sx={{ textDecoration: 'underline', ml: 0.5 }}>Contact us.</Link>
  </Typography>
  <ArrowRightIcon sx={{ position: 'absolute', right: 20, fontSize: '1.2rem' }} />
 </Box>
);

// 2. The Mega Menu (Pure CSS Logic)
const MegaMenu = ({ category }) => {
 const data = MENU_DATA[category];

 // If no data for this category (e.g. Gifts), don't render content but keep logic if needed
 if (!data) return null;

 return (
  <Box
   className="mega-menu"
   sx={{
    position: 'fixed', // Fixed to viewport to span full width
    top: '155px', // Height of TopBar + Header + Nav
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTop: '1px solid #e0e0e0',
    width: '100vw',
    opacity: 0, // Hidden state
    visibility: 'hidden', // Hidden state
    transform: 'translateY(-10px)', // Slide effect start
    transition: 'opacity 0.3s ease, transform 0.3s ease, visibility 0.3s',
    zIndex: 1200,
    boxShadow: '0px 10px 20px rgba(0,0,0,0.05)',
    py: 6,
    maxHeight: 'calc(100vh - 140px)',
    overflowY: 'auto'
   }}
  >
   <Container maxWidth="lg">
    <Grid container spacing={4}>
     {/* Render Columns */}
     {data.columns.map((col, idx) => (
      <Grid item xs={12} sm={data.image ? 3 : 2.4} key={idx}>
       <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 2, fontSize: '0.85rem' }}>
        {col.title}
       </Typography>
       <Stack spacing={1.5}>
        {col.items.map((item, i) => (
         <Link
          key={i}
          href="#"
          underline="hover"
          color="textPrimary"
          sx={{
           fontSize: '0.8rem',
           color: item.includes('>') ? 'black' : '#555',
           fontWeight: item.includes('>') ? 'bold' : 'normal',
           display: 'block'
          }}
         >
          {item}
         </Link>
        ))}
       </Stack>
      </Grid>
     ))}
    </Grid>
   </Container>
  </Box>
 );
};

// 3. Main Header Component
const TiffanyHeader = () => {
 return (
  <Box sx={{ width: '100%' }}>
   <CssBaseline />
   <TopNotificationBar />
   <AppBar
    position="static"
    color="transparent"
    elevation={0}
    sx={{ pt: 1, pb: 0, backgroundColor: 'white' }}
   >
    <Container maxWidth="xl">
     <Toolbar sx={{ justifyContent: 'space-between', minHeight: '60px' }}>

      {/* Left Utility */}
      <Stack direction="row" spacing={3} alignItems="center">
       <SearchIcon sx={{ fontSize: 24, cursor: 'pointer' }} />
       <PlaceIcon sx={{ fontSize: 24, cursor: 'pointer' }} />
       <Typography variant="body2" sx={{ display: { xs: 'none', md: 'block' }, fontWeight: 500, fontSize: '13px', cursor: 'pointer' }}>
        Client Care
       </Typography>
      </Stack>

      {/* Center Logo */}
      <Typography
       variant="h4"
       component="div"
       sx={{
        cursor: 'pointer'
       }}
      >
       SonaLane
      </Typography>

      {/* Right Utility */}
      <Stack direction="row" spacing={3} alignItems="center">
       <Stack direction="row" spacing={1} alignItems="center" sx={{ cursor: 'pointer', display: { xs: 'none', md: 'flex' } }}>
        <CalendarIcon fontSize="small" />
        <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '13px' }}>
         Book an Appointment
        </Typography>
       </Stack>
       <PersonIcon sx={{ fontSize: 24, cursor: 'pointer' }} />
       <FavoriteIcon sx={{ fontSize: 24, cursor: 'pointer' }} />
       <BagIcon sx={{ fontSize: 24, cursor: 'pointer' }} />
      </Stack>
     </Toolbar>

     {/* Row 2: Navigation Links (Triggers for Mega Menu) */}
     <Stack
      direction="row"
      justifyContent="center"
      spacing={6}
      sx={{
       py: 1.5,
       position: 'relative'
      }}
     >
      {NAV_LINKS.map((category) => (
       <Box
        key={category}
        sx={{
         position: 'static', // Key: Allows hover here to affect Fixed child
         cursor: 'pointer',
         borderBottom: '2px solid transparent',
         paddingBottom: '4px',
         '&:hover': {
          borderBottom: '2px solid black',
         },
         // THE CSS MAGIC: When hovering this Box, find the child with class .mega-menu
         '&:hover .mega-menu': {
          opacity: 1,
          visibility: 'visible',
          transform: 'translateY(0)',
         }
        }}
       >
        <Typography
         variant="body2"
         sx={{
          fontSize: '13px',
          fontWeight: 500,
          color: '#333'
         }}
        >
         {category}
        </Typography>

        {/* The Mega Menu is rendered INSIDE the nav item but styled Fixed */}
        <MegaMenu category={category} />
       </Box>
      ))}
     </Stack>
    </Container>
   </AppBar>
  </Box>
 );
};

export default TiffanyHeader;