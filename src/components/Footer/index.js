'use client'
import React from 'react';
import {
 Box,
 Container,
 Grid,
 Typography,
 Button,
 TextField,
 Stack,
 IconButton,
 Divider,
 Link,
 useTheme,
 useMediaQuery
} from '@mui/material';
import {
 Phone as PhoneIcon,
 EmailOutlined as EmailIcon,
 CalendarMonthOutlined as CalendarIcon,
 Instagram,
 Facebook,
 Pinterest,
 Twitter,
 KeyboardArrowUp as ArrowUpIcon,
 VerifiedUserOutlined,
 DiamondOutlined,
 ScaleOutlined
} from '@mui/icons-material';

// --- Constants ---
const GOLD_ACCENT = '#D4AF37';
const TEXT_DARK = '#1A1A1A';
const BG_GRAY = '#F2F2F2'; // Light gray for Contact banner

// --- Data ---
const FOOTER_LINKS = [
 {
  title: "ABOUT US",
  items: ["Our Story", "The Sona Difference", "Sustainable Sourcing", "Reviews", "Careers", "Press"]
 },
 {
  title: "CUSTOMER CARE",
  items: ["Contact Us", "Delivery & Collection", "Returns & Refunds", "Lifetime Warranty", "Ring Size Guide", "FAQs"]
 },
 {
  title: "JEWELLERY GUIDES",
  items: ["Diamond Education", "Metal Guide", "Gemstone Guide", "Polki & Kundan Guide", "Bridal Jewellery Guide", "Care Instructions"]
 }
];

const STORE_LOCATIONS = [
 "Mumbai - Bandra", "Mumbai - Colaba", "Delhi - Defence Colony",
 "Delhi - DLF Emporio", "Bangalore - Indiranagar", "Hyderabad - Jubilee Hills",
 "Chennai - T. Nagar", "Kolkata - Park Street", "Jaipur - C Scheme",
 "Ahmedabad - CG Road"
];

// --- Sub-Components ---

// 1. Contact Banner (Top Section)
const ContactBanner = () => {
 return (
  <Box sx={{ backgroundColor: BG_GRAY, py: 6, borderTop: '1px solid #e0e0e0' }}>
   <Container maxWidth="xl">
    <Grid container alignItems="center" spacing={4}>
     {/* Text Side */}
     <Grid item xs={12} md={4}>
      <Typography variant="h4" sx={{ mb: 1 }}>
       Contact Us
      </Typography>
      <Typography variant="body1" color="text.secondary">
       Our Jewellery Experts are here to help
      </Typography>
     </Grid>

     {/* Buttons Side */}
     <Grid item xs={12} md={8}>
      <Stack
       direction={{ xs: 'column', sm: 'row' }}
       spacing={2}
       justifyContent={{ md: 'flex-end' }}
      >
       {[
        { icon: <PhoneIcon />, label: "022-4567-8900" },
        { icon: <EmailIcon />, label: "service@sonalane.com" },
        { icon: <CalendarIcon />, label: "Request an appointment" }
       ].map((btn, idx) => (
        <Button
         key={idx}
         variant="outlined"
         startIcon={btn.icon}
         sx={{
          color: TEXT_DARK,
          borderColor: '#999',
          borderRadius: 0,
          textTransform: 'none',
          py: 1.5,
          px: 3,
          fontSize: '0.9rem',
          '&:hover': {
           borderColor: GOLD_ACCENT,
           backgroundColor: 'white'
          }
         }}
        >
         {btn.label}
        </Button>
       ))}
      </Stack>
     </Grid>
    </Grid>
   </Container>
  </Box>
 );
};

// 2. Trust Badges (Replicating GIA/IGI logos with Icons/Text for reliability)
const TrustBadges = () => (
 <Stack direction="row" spacing={4} alignItems="center" sx={{ opacity: 0.6 }}>
  <Stack alignItems="center" spacing={0.5}>
   <DiamondOutlined fontSize="large" />
   <Typography variant="caption" fontWeight="bold">GIA</Typography>
  </Stack>
  <Stack alignItems="center" spacing={0.5}>
   <VerifiedUserOutlined fontSize="large" />
   <Typography variant="caption" fontWeight="bold">BIS Hallmark</Typography>
  </Stack>
  <Stack alignItems="center" spacing={0.5}>
   <ScaleOutlined fontSize="large" />
   <Typography variant="caption" fontWeight="bold">Assay Assured</Typography>
  </Stack>
  {/* Text only representation for others */}
  <Typography variant="h6" sx={{ color: '#555' }}>IGI</Typography>
  <Typography variant="h6" sx={{ color: '#555' }}>SGL</Typography>
 </Stack>
);

// --- Main Footer Component ---
const SonaLaneFooter = () => {
 const theme = useTheme();
 const isMobile = useMediaQuery(theme.breakpoints.down('md'));

 const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
 };

 return (
  <Box component="footer" sx={{ bgcolor: 'white', color: TEXT_DARK }}>

   {/* 1. Contact Banner Section */}
   <ContactBanner />

   {/* 2. Main Links & Newsletter Section */}
   <Container maxWidth="xl" sx={{ py: 8 }}>

    {/* Logo */}
    <Typography
     variant="h4"
     sx={{
      fontWeight: 700,
      mb: 6,
      letterSpacing: '1px'
     }}
    >
     SonaLane
    </Typography>

    <Grid container spacing={5}>

     {/* Left Side: Navigation Links */}
     {FOOTER_LINKS.map((section) => (
      <Grid item size={{
       xs: 6,
       sm: 6,
       md: 2
      }} key={section.title}>
       <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 3, letterSpacing: '1px' }}>
        {section.title}
       </Typography>
       <Stack spacing={1.5}>
        {section.items.map((item) => (
         <Link
          key={item}
          href="#"
          underline="hover"
          color="text.secondary"
          sx={{ fontSize: '0.9rem', '&:hover': { color: GOLD_ACCENT } }}
         >
          {item}
         </Link>
        ))}
       </Stack>
      </Grid>
     ))}

     {/* Stores Column (Split for density like screenshot) */}
     <Grid item size={{
      xs: 6,
      sm: 6,
      md: 2
     }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 3, letterSpacing: '1px' }}>
       STORES
      </Typography>
      <Grid container>
       {/* Split locations into two mini columns if needed, or just list them */}
       <Grid item xs={12}>
        <Stack spacing={1.5}>
         {STORE_LOCATIONS.map((loc) => (
          <Link
           key={loc}
           href="#"
           underline="hover"
           color="text.secondary"
           sx={{ fontSize: '0.9rem', '&:hover': { color: GOLD_ACCENT } }}
          >
           {loc}
          </Link>
         ))}
        </Stack>
       </Grid>
      </Grid>
     </Grid>

     {/* Right Side: Newsletter */}
     <Grid item size={{
      xs: 12,
      md: 4
     }} sx={{ pl: { md: 8 } }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 3, letterSpacing: '1px' }}>
       SIGN UP FOR OUR NEWSLETTER
      </Typography>

      <Box component="form" noValidate autoComplete="off">
       <Stack spacing={3}>
        <TextField
         fullWidth
         placeholder="Name"
         variant="standard"
         InputProps={{ disableUnderline: false }}
        />
        <TextField
         fullWidth
         placeholder="Birthday (Optional)"
         variant="standard"
        />
        <TextField
         fullWidth
         placeholder="Email"
         variant="standard"
        />
        <Box sx={{ pt: 2 }}>
         <Button
          variant="outlined"
          sx={{
           borderRadius: 0,
           borderColor: TEXT_DARK,
           color: TEXT_DARK,
           px: 5,
           py: 1,
           '&:hover': {
            backgroundColor: TEXT_DARK,
            color: 'white',
            borderColor: TEXT_DARK
           }
          }}
         >
          Subscribe
         </Button>
        </Box>
       </Stack>
      </Box>
     </Grid>
    </Grid>
   </Container>

   <Divider />

   {/* 3. Bottom Bar: Social, Trust, Legal */}
   <Container maxWidth="xl" sx={{ py: 4 }}>
    <Grid container alignItems="center" spacing={3}>

     {/* Social Icons */}
     <Grid item size={{
      xs: 12,
      md: 6
     }}>
      <Stack direction="row" spacing={1}>
       <IconButton color="inherit"><Instagram /></IconButton>
       <IconButton color="inherit"><Facebook /></IconButton>
       <IconButton color="inherit"><Pinterest /></IconButton>
       <IconButton color="inherit"><Twitter /></IconButton>
      </Stack>
     </Grid>


     {/* Trust Badges */}
     <Grid item size={{
      xs: 12,
      md: 6
     }}>
      <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', md: 'center' } }}>
       <TrustBadges />
       <IconButton
        onClick={scrollToTop}
        sx={{
         border: '1px solid #ddd',
         '&:hover': { borderColor: GOLD_ACCENT, color: GOLD_ACCENT }
        }}
       >
        <ArrowUpIcon />
       </IconButton>
      </Box>

     </Grid>


    </Grid>

    {/* Copyright & Legal Links */}
    <Box sx={{ mt: 6, pt: 3, borderTop: '1px solid #f0f0f0' }}>
     <Stack
      direction={{ xs: 'column', md: 'row' }}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-start', md: 'center' }}
      spacing={2}
     >
      <Typography variant="caption" color="text.secondary">
       © 2025 SonaLane. All Rights Reserved.
      </Typography>

      <Stack direction="row" spacing={3} flexWrap="wrap">
       {['Privacy Policy', 'Cookies Policy', 'Terms & Conditions', 'Sitemap'].map(link => (
        <Link
         key={link}
         href="#"
         color="text.secondary"
         underline="hover"
         variant="caption"
        >
         {link}
        </Link>
       ))}
      </Stack>
     </Stack>
    </Box>

   </Container>
  </Box>
 );
};

export default SonaLaneFooter;