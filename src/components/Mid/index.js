'use client'
import React from 'react';
import {
    Box,
    Container,
    Typography,
    Grid, // Using Grid v2 syntax
    Button,
    Stack,
    Card,
    CardMedia,
    CardContent,
    IconButton,
    Divider,
    Paper
} from '@mui/material';
import {
    ArrowForward,
    PlayCircleOutline,
    FavoriteBorder,
    DiamondOutlined,
    DesignServicesOutlined,
    SecurityOutlined,
    WorkspacePremiumOutlined,
    LocalShippingOutlined
} from '@mui/icons-material';

// --- Swiper ---
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import SonaExpressions from './SonaExpressions';
import DiscoverCollection from './Collections';

// --- Constants ---
const GOLD = '#F5E6E8';
const DARK_BG = '#F5E6E8';
const TEXT_MAIN = '#1a1a1a';
const OFF_WHITE = '#F5E6E8';

// --- Mock Data ---
const COLLECTIONS = [
    { title: "Bridal", img: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/32153851/2025/1/11/0476954f-80ba-4a74-ad60-ece6428678711736590070928-Rubans-22K-Gold-Plated-Multicolor-Kundan--Cubic-Zirconia-Stu-1.jpg" },
    { title: "Daily Wear", img: "https://rubans.in/cdn/shop/articles/22kt-gold-plated-high-quality-ad-and-zirconia-studded-multilayered-necklace-set-necklaces-necklace-sets-chains-mangalsutra-36141233701038.webp?v=1719222479" },
    { title: "Gifts", img: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?q=80&w=2068&auto=format&fit=crop" }
];

const PRODUCTS = [
    { name: "The Solitaire Pendent", price: "₹ 45,000", img: "https://cdn.caratlane.com/media/catalog/product/S/P/SP00039-WGP900_1_lar.jpg" },
    { name: "Eternity Band", price: "₹ 62,500", img: "https://caratbazaar.in/cdn/shop/files/HS-27R.1643.jpg?v=1733494704" },
    { name: "Royal Emerald Ring", price: "₹ 88,000", img: "https://s7g8.scene7.com/is/image/BradfordEurasiaMaster/0130740001?wid=700&hei=700&fmt=pjpeg&qlt=85,0" },
    { name: "Gold Hoop Earrings", price: "₹ 24,000", img: "https://kinclimg1.bluestone.com/f_jpg,c_scale,w_1024,q_80,b_rgb:f0f0f0/giproduct/BINK0363H03_YAA18DIG6XXXXXXXX_ABCD00-PICS-00004-1024-78023.png" },
    { name: "The Solitaire Pendent", price: "₹ 45,000", img: "https://cdn.caratlane.com/media/catalog/product/S/P/SP00039-WGP900_1_lar.jpg" },
    { name: "Eternity Band", price: "₹ 62,500", img: "https://caratbazaar.in/cdn/shop/files/HS-27R.1643.jpg?v=1733494704" },
    { name: "Royal Emerald Ring", price: "₹ 88,000", img: "https://s7g8.scene7.com/is/image/BradfordEurasiaMaster/0130740001?wid=700&hei=700&fmt=pjpeg&qlt=85,0" },
    { name: "Gold Hoop Earrings", price: "₹ 24,000", img: "https://kinclimg1.bluestone.com/f_jpg,c_scale,w_1024,q_80,b_rgb:f0f0f0/giproduct/BINK0363H03_YAA18DIG6XXXXXXXX_ABCD00-PICS-00004-1024-78023.png" },
];

// --- Sub-Components ---

const SectionHeading = ({ title, sub }) => (
    <Box sx={{ mb: 5, textAlign: 'center' }}>
        <Typography variant="overline" sx={{ color: GOLD, letterSpacing: '3px', fontWeight: 600 }}>
            {sub}
        </Typography>
        <Typography variant="h3" sx={{ mt: 1, color: TEXT_MAIN }}>
            {title}
        </Typography>
    </Box>
);

const EditorialButton = ({ text, dark = false }) => (
    <Button
        disableRipple
        endIcon={<ArrowForward sx={{ fontSize: '1rem !important' }} />}
        sx={{
            p: 0,
            color: dark ? '#fff' : TEXT_MAIN,
            fontFamily: 'inherit',
            textTransform: 'none',
            fontSize: '1rem',
            letterSpacing: '0.5px',
            background: 'transparent',
            borderBottom: `1px solid ${dark ? '#fff' : TEXT_MAIN}`,
            borderRadius: 0,
            minWidth: 'auto',
            pb: 0.5,
            '&:hover': {
                color: GOLD,
                borderBottomColor: GOLD,
                background: 'transparent'
            }
        }}
    >
        {text}
    </Button>
);

// =======================================================
// MAIN COMPONENT
// =======================================================
const PremiumMidSection = () => {
    return (
        <Box sx={{ width: '100%', overflow: 'hidden', bgcolor: '#fff' }}>

            <DiscoverCollection />

            {/* ------------------------------------------------------------------
          SECTION 1: THE SPOTLIGHT (Asymmetrical Layout)
          A large editorial image on left, text + product on right.
      ------------------------------------------------------------------ */}
            <Box sx={{ py: 10, bgcolor: OFF_WHITE }}>
                <Container maxWidth="xl">
                    <Grid container spacing={6} alignItems="center">
                        {/* Left: Big Mood Image */}
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Box
                                sx={{
                                    height: { xs: '400px', md: '700px' },
                                    width: '100%',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    borderRadius: 2
                                }}
                            >
                                <Box
                                    component="img"
                                    src="https://yellowchimes.com/cdn/shop/files/1737695148981_3.jpg?v=1742992938"
                                    sx={{
                                        width: '100%', height: '100%', objectFit: 'cover',
                                        transition: 'transform 1.5s ease',
                                        '&:hover': { transform: 'scale(1.02)' },
                                        borderRadius: 2
                                    }}
                                />
                            </Box>
                        </Grid>

                        {/* Right: Story & Mini Product Carousel */}
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Stack spacing={4} sx={{ px: { md: 4 } }}>
                                <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '4px' }}>
                                    NEW COLLECTION
                                </Typography>
                                <Typography variant="h2" sx={{ lineHeight: 0.5 }}>
                                    The Golden Hour
                                </Typography>
                                <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8 }}>
                                    Inspired by the warm glow of the setting sun, our latest collection features
                                    22K gold intricate detailing combined with uncut Polki diamonds.
                                    Timeless heritage meets modern luxury.
                                </Typography>
                                <Box>
                                    <EditorialButton text="View the Lookbook" />
                                </Box>

                                <Divider sx={{ my: 2 }} />

                                {/* Mini Swiper for products in this collection */}
                                <Box sx={{ width: '100%', pt: 2 }}>
                                    <Swiper
                                        slidesPerView={2}
                                        spaceBetween={20}
                                        modules={[Autoplay]}
                                        autoplay
                                    >
                                        {PRODUCTS.slice(0, 3).map((p, i) => (
                                            <SwiperSlide key={i}>
                                                <Box sx={{ textAlign: 'center', cursor: 'pointer', borderRadius: 2 }}>
                                                    <Box
                                                        component="img"
                                                        src={p.img}
                                                        sx={{
                                                            width: '100%', height: '150px', objectFit: 'cover', mb: 1, borderRadius: 2,
                                                            '&:hover': { transform: 'scale(1.02)' },
                                                            transition: ' 0.6s ease-out',
                                                        }}
                                                    />
                                                    <Typography variant="subtitle2" sx={{ fontFamily: 'serif' }}>{p.name}</Typography>
                                                </Box>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                </Box>
                            </Stack>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* ------------------------------------------------------------------
          SECTION 2: CURATED CATEGORIES (Tall Editorial Cards)
          Vertical images with overlay text.
      ------------------------------------------------------------------ */}
            <Container maxWidth="xl" sx={{ py: 12 }}>
                <SectionHeading title="Curated Essentials" sub="SHOP BY CATEGORY" />
                <Grid container spacing={3}>
                    {COLLECTIONS.map((col, idx) => (
                        <Grid size={{ xs: 12, md: 4 }} key={idx}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    height: '550px',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    group: 'true' // marker for hover
                                    ,
                                    borderRadius: 2

                                }}
                            >
                                <Box
                                    component="img"
                                    src={col.img}
                                    sx={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.6s ease-out',
                                        '&:hover': { transform: 'scale(1.05)' },
                                        borderRadius: 2
                                    }}
                                />
                                {/* Overlay Text */}
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        width: '100%',
                                        p: 4,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                                        color: 'white'
                                    }}
                                >
                                    <Typography variant="h4" sx={{ mb: 1 }}>
                                        {col.title}
                                    </Typography>
                                    <Stack direction="row" alignItems="center" spacing={1} sx={{ opacity: 0.9 }}>
                                        <Typography variant="button">Shop Now</Typography>
                                        <ArrowForward fontSize="small" />
                                    </Stack>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* ------------------------------------------------------------------
          SECTION 3: CRAFTSMANSHIP (Dark Mode / Video Feel)
          Full width, dark background, premium branding.
      ------------------------------------------------------------------ */}
            <Box sx={{ bgcolor: '#f3495fff', color: 'white', py: 15 }}>
                <Container maxWidth="xl">
                    <Grid container spacing={8} alignItems="center">
                        <Grid size={{ xs: 12, md: 5 }}>
                            <Typography variant="overline" sx={{ color: '#0a0001ff', letterSpacing: '2px' }}>
                                THE ATELIER
                            </Typography>
                            <Typography variant="h2" sx={{ mt: 2, mb: 3, color: '#ffe5e8ff' }}>
                                Mastery in Every Detail
                            </Typography>
                            <Typography variant="body1" sx={{ color: '#ebe8e9ff', mb: 5, lineHeight: 1.8, fontSize: '1.1rem' }}>
                                From the sourcing of conflict-free gemstones to the final polish,
                                every SonaLane piece is a testament to generations of Indian craftsmanship.
                                We don't just make jewelry; we craft legacies.
                            </Typography>
                            <EditorialButton text="Read Our Story" dark />
                        </Grid>
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Box sx={{ position: 'relative', height: '500px', width: '100%', borderRadius: 2 }}>
                                <Box
                                    component="img"
                                    src="https://cdn.img.yes.pl/NY18932-Z0D42-000000-000/web/NY18932-Z0D42-000000-000-2.jpg"
                                    sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, borderRadius: 2 }}
                                />
                                {/* Play Button Overlay */}
                                <Box
                                    sx={{
                                        position: 'absolute', inset: 0, display: 'flex',
                                        alignItems: 'center', justifyContent: 'center'
                                    }}
                                >
                                    <IconButton sx={{ color: 'white', border: '1px solid rgba(255,255,255,0.3)', p: 3 }}>
                                        <PlayCircleOutline sx={{ fontSize: 50 }} />
                                    </IconButton>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* ------------------------------------------------------------------
          SECTION 4: SHOP THE LOOK (Visual Merchandising)
          Image Left, Stacked Products Right.
      ------------------------------------------------------------------ */}
            <Container maxWidth="xl" sx={{ py: 12 }}>
                <SectionHeading title="Shop The Look" sub="STYLING GUIDE" />

                <Grid container spacing={4} alignItems="stretch">

                    {/* LEFT — MODEL IMAGE */}
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Box
                            sx={{
                                position: "relative",
                                height: { xs: 420, md: 650 },
                                borderRadius: 3,
                                overflow: "hidden",
                                backgroundImage: `url(https://www.noafinejewellery.com/cdn/shop/files/noa-fine-jewellery-rainbow-collection-hp_1800x.jpg?v=1644349593)`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                            }}
                        >

                            {/* Soft gradient overlay */}
                            <Box
                                sx={{
                                    position: "absolute",
                                    inset: 0,
                                    background:
                                        "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.1) 60%, transparent)",
                                }}
                            />

                            {/* Editorial label */}
                            <Box
                                sx={{
                                    position: "absolute",
                                    bottom: 24,
                                    left: 24,
                                    bgcolor: "rgba(255,255,255,0.75)",
                                    backdropFilter: "blur(8px)",
                                    px: 3,
                                    py: 1,
                                    borderRadius: 2,
                                    fontSize: "0.9rem",
                                    fontWeight: 600,
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                                }}
                            >
                                Complete The Look →
                            </Box>
                        </Box>
                    </Grid>

                    {/* RIGHT — PRODUCTS */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Stack spacing={3} sx={{ height: "100%" }}>
                            {PRODUCTS?.slice(0, 3).map((item, idx) => (
                                <Box
                                    key={idx}
                                    sx={{
                                        flex: 1,
                                        bgcolor: "#FFFFFF",
                                        borderRadius: 1,
                                        p: 3,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 3,
                                        boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                                        border: "1px solid rgba(0,0,0,0.06)",
                                        transition: "all 0.35s ease",
                                        cursor: "pointer",

                                        "&:hover": {
                                            transform: "translateY(-6px)",
                                            boxShadow: "0 16px 26px rgba(0,0,0,0.12)",
                                        },

                                        "&:hover .addBtn": {
                                            opacity: 1,
                                            transform: "translateY(0px)",
                                        },
                                    }}
                                >
                                    {/* Product Image */}
                                    <Box
                                        component="img"
                                        src={item.img}
                                        sx={{
                                            width: 110,
                                            height: 110,
                                            objectFit: "cover",
                                            borderRadius: 1,
                                        }}
                                    />

                                    {/* Info */}
                                    <Box sx={{ flexGrow: 1 }}>
                                        <Typography
                                            variant="h6"
                                            sx={{ fontFamily: "serif", fontSize: "1.25rem", fontWeight: 600 }}
                                        >
                                            {item.name}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mt: 0.5, mb: 1 }}
                                        >
                                            {item.price}
                                        </Typography>

                                        {/* Hidden CTA button */}
                                        <Typography
                                            className="addBtn"
                                            variant="caption"
                                            sx={{
                                                display: "inline-block",
                                                textDecoration: "underline",
                                                cursor: "pointer",
                                                opacity: 0,
                                                transform: "translateY(6px)",
                                                transition: "0.3s",
                                                fontWeight: 600,
                                            }}
                                        >
                                            Add to Bag
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </Grid>
                </Grid>
            </Container>


            {/* ------------------------------------------------------------------
          SECTION 5: BEST SELLERS (Minimalist Swiper)
          Clean product cards without borders.
      ------------------------------------------------------------------ */}
            <Box sx={{ py: 8, bgcolor: OFF_WHITE }}>
                <Container maxWidth="xl">

                    {/* Header */}
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-end"
                        sx={{ mb: 8 }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            <Typography
                                variant="overline"
                                color="text.secondary"
                                sx={{
                                    letterSpacing: "2px",
                                    position: "relative",
                                    fontSize: "0.75rem",
                                    "&::after": {
                                        content: '""',
                                        position: "absolute",
                                        left: 0,
                                        bottom: 0,
                                        width: "40px",
                                        height: "3px",
                                        borderRadius: 2,
                                        bgcolor: GOLD,
                                    },
                                }}
                            >
                                MOST LOVED
                            </Typography>

                            <Typography
                                variant="h3"
                                sx={{
                                    fontWeight: 700,
                                    display: "inline-block",
                                }}
                            >
                                Trending Now
                            </Typography>
                        </Box>

                        <EditorialButton text="View All" />
                    </Stack>

                    {/* Carousel */}
                    <Swiper
                        slidesPerView={1}
                        spaceBetween={30}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 4 },
                        }}
                        modules={[Pagination]}
                        style={{ paddingBottom: "40px" }}
                    >
                        {PRODUCTS.map((prod, i) => (
                            <SwiperSlide key={i}>
                                <Box
                                    sx={{
                                        cursor: "pointer",
                                        transition: "all .3s ease",
                                        "&:hover .product-card": {
                                            boxShadow: "0 18px 28px rgba(0,0,0,0.08)",
                                        },
                                        "&:hover .product-img": {
                                            transform: "scale(1.08)",
                                            filter: "brightness(1.08)",
                                        },
                                    }}
                                >
                                    {/* CARD */}
                                    <Box
                                        className="product-card"
                                        sx={{
                                            bgcolor: "white",
                                            borderRadius: 1,
                                            overflow: "hidden",
                                            border: "1px solid rgba(0,0,0,0.06)",
                                            transition: "all .3s ease",
                                        }}
                                    >
                                        {/* IMAGE */}
                                        <Box sx={{ height: 340, position: "relative" }}>
                                            <Box
                                                component="img"
                                                src={prod.img}
                                                className="product-img"
                                                sx={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                    transition: "all .5s cubic-bezier(.25,.8,.25,1)",
                                                }}
                                            />

                                            {/* Wishlist Button */}
                                            <IconButton
                                                sx={{
                                                    position: "absolute",
                                                    top: 14,
                                                    right: 14,
                                                    backdropFilter: "blur(6px)",
                                                    bgcolor: "rgba(255,255,255,0.6)",
                                                    boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                                                    "&:hover": {
                                                        bgcolor: GOLD,
                                                        color: "#fff",
                                                    },
                                                }}
                                            >
                                                <FavoriteBorder fontSize="small" />
                                            </IconButton>
                                        </Box>

                                        {/* PRODUCT INFO */}
                                        <Box sx={{ p: 3 }}>
                                            <Typography
                                                variant="h6"
                                                sx={{
                                                    fontFamily: "serif",
                                                    fontSize: "1.2rem",
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {prod.name}
                                            </Typography>

                                            <Typography
                                                variant="body1"
                                                color="text.secondary"
                                                sx={{ mt: 0.8, fontWeight: 500 }}
                                            >
                                                {prod.price}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Container>
            </Box>


            {/* ------------------------------------------------------------------
          SECTION 6: THE SERVICE PLEDGE (Icons Grid)
          High-end service differentiators.
      ------------------------------------------------------------------ */}
            <Container maxWidth="lg" sx={{ py: 12 }}>
                <Grid container spacing={6} textAlign="center">
                    {[
                        {
                            icon: <DiamondOutlined sx={{ fontSize: 46, color: GOLD }} />,
                            title: "Conflict-Free Diamonds",
                            desc: "Ethically sourced and certified by GIA for your peace of mind.",
                        },
                        {
                            icon: <DesignServicesOutlined sx={{ fontSize: 46, color: GOLD }} />,
                            title: "Bespoke Customization",
                            desc: "Work with designers to create your unique masterpiece.",
                        },
                        {
                            icon: <WorkspacePremiumOutlined sx={{ fontSize: 46, color: GOLD }} />,
                            title: "Certified Jewellery",
                            desc: "Every piece comes with BIS Hallmark and GIA certification.",
                        },
                    ].map((item, i) => (
                        <Grid key={i} size={{ xs: 12, md: 4 }}>
                            <Box
                                sx={{
                                    p: 4,
                                    borderRadius: 2,
                                    backdropFilter: "blur(0px)",
                                    transition: "all 0.35s ease",
                                    cursor: "pointer",
                                    border: "1px solid transparent",

                                    "&:hover": {
                                        transform: "translateY(-8px)",
                                        backdropFilter: "blur(12px)",
                                        bgcolor: "rgba(255,255,255,0.35)",
                                        borderColor: "rgba(255,255,255,0.4)",
                                        boxShadow: "0 18px 36px rgba(0,0,0,0.12)",
                                    },
                                }}
                            >
                                <Box sx={{ mb: 2 }}>{item.icon}</Box>

                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 600,
                                        mb: 1,
                                    }}
                                >
                                    {item.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ lineHeight: 1.6 }}
                                >
                                    {item.desc}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>


            <SonaExpressions />

        </Box>
    );
};

export default PremiumMidSection;