import React from 'react'
import Image from 'next/image'
import HeroBanner from '../components/Banner'
import AutoScrollCarousel from '../components/Horizontal'
import CommunicationMasterclass from '../components/Communication';
import Sticky from '../components/Sticky';
import AutoScrollVideos from '../components/Video';
import TestimonialsSection from '../components/VerticalTestimonial';
import StatsSection from '../components/Stats';
import StackedModules from '../components/Stacked';
import HowWeServeYou from '../components/Serve';
import TargetAudience from '../components/Masterclass';
import FAQSection from '../components/FAQ';
import { Briefcase, UserRound, GraduationCap,ContactRound, Heart, PartyPopper, Users, Building2, DollarSign, AlertCircle, Ship } from 'lucide-react';
import ServiceSection from '../components/Bestservice';
import HorizontalScrollTarget from '../components/Masterclass';
import TourPackage from '../components/PackageCard';
import Testimonials from '../components/Testemonial';
import FloatingContact from '../components/FloatingContact';
import DinnercruisepartyBookingform from '../components/DinnercruisepartyBookingform';


const adventureCards = [
  { 
    title: "Luxury Dinner Cruise in Goa", 
    subtitle: "Luxury Dinner Cruise in Goa", 
    image: "/dinner/luxury-cruise.avif" 
  },
  { 
    title: "Live DJ & Cruise Party", 
    subtitle: "Bollywood Music, Dance Floor & Entertainment", 
    image: "/dinner/disco.jpeg" 
  },
  { 
    title: "Unlimited Buffet Dinner", 
    subtitle: "Veg, Non-Veg & Jain Food Options", 
    image: "/dinner/middle.jpg" 
  },
  { 
    title: "Casino Ship Sightseeing", 
    subtitle: "Big Daddy, Pride & Deltin Views", 
    image: "/dinner/open.jpeg" 
  },
  { 
    title: "Goa Cultural Performances", 
    subtitle: "Live Dance Shows & Portuguese Performances", 
    image: "/dinner/traditonal-dance.jpg" 
  },
  { 
    title: "Special Celebrations", 
    subtitle: "Birthday, Anniversary & Group Parties", 
    image: "/dinner/sunset-dinner.jpg" 
  },
];

const myData = [
  {
    id: 1,
    tag:"The Evening Begins",
    title: " Welcome & Boarding Experience",
    videos: 5,
    time: "30 mins",
    points: [
      "Hotel pickup & smooth transfer",
      "Welcome drinks at boarding",
      "Warm hospitality on arrival",
      "Comfortable seating arrangement"
    ]
  },
  {
    id: 2,
    tag:"The Luxury Cruise Ride",
    title: " 4-Hour Double Decker Experience",
    videos: 8,
    time: "4 hours",
    points: [
      "Scenic cruise on Mandovi River",
      "Open-air upper deck views",
      "Casino sightseeing during ride",
      "Beautiful night skyline of Goa"
    ]
  },
  {
    id: 3,
    tag:"The Grand Dinner Experience",
    title: "Unlimited Buffet & Drinks",
    videos: 6,
    time: "1.5 hour",
    points: [
      "Unlimited veg & non-veg buffet",
      "Jain food available",
      "2 complimentary drinks",
      "Bar service with premium options"
    ]
  },
  {
    id: 4,
    tag:"The Entertainment Night",
    title: "DJ, Dance & Cultural Shows",
    videos: 10,
    time: "2 hours",
    points: [
      "Live Bollywood DJ",
      "6–7 dance performances",
      "Goan & Portuguese cultural acts",
      "Fun games with spot prizes",
      "Laser light show finale"
    ]
  },
  {
    id: 5,
    tag:"The Celebration & Smooth Drop",
    title: "Hassle-Free Experience",
    videos: 4,
    time: "30 mins",
    points: [
      "Birthday & anniversary setups",
      "Group celebration arrangements",
      "Safe return drop at hotel",
      "Well-managed event coordination",
      "No hidden charges"
    ]
  }
];

const targets = [
  {
    title: "Couples & Date Nights",
    icon: <Heart className="text-cyan-600" size={24} />,
    description:
      "For couples looking to enjoy a romantic evening with live music, candle-lit vibes, scenic river views, and unforgettable moments."
  },
  {
    title: "Birthday & Anniversary Celebrations",
    icon: <PartyPopper className="text-cyan-600" size={24} />,
    description:
      "Perfect for celebrating special occasions with custom setups, dance performances, DJ music, and a grand laser show finale."
  },
  {
    title: "Friends & Party Groups",
    icon: <Users className="text-cyan-600" size={24} />,
    description:
      "For groups who want a lively night with unlimited buffet, drinks, dance floor, games, and full-on party vibes."
  },
  {
    title: "Corporate & Private Events",
    icon: <Building2 className="text-cyan-600" size={24} />,
    description:
      "Ideal for team outings, corporate gatherings, and private cruise celebrations with organized hospitality and premium service."
  }
];
const features = [
  { 
    id: 1, 
    text: "Last-Minute Booking & Sold-Out Cruise Seats",
    icon: <Ship className="text-red-500" />,
    mobileOrder: "order-1", // Top center on mobile
    position: "lg:col-start-2 lg:row-start-1" // Apex of triangle on desktop
  },
  { 
    id: 2, 
    text: "Hidden Charges for Drinks, Dinner & Seating",
    icon: <DollarSign className="text-red-500" />,
    mobileOrder: "order-2", // Bottom left
    position: "lg:col-start-1 lg:row-start-2"
  },
  { 
    id: 3, 
    text: "Low-Quality Boats, Poor Entertainment & No Coordination",
    icon: <AlertCircle className="text-red-500" />,
    mobileOrder: "order-3", // Bottom right
    position: "lg:col-start-3 lg:row-start-2"
  },
];

const serviceFeatures = [
  {
    title: "Reserved Dinner Table Seating- Guaranteed Seating",
    description: "Enjoy your dinner comfortably with pre-arranged table seating for a relaxed cruise experience. Your dinner table is reserved and confirmed the moment you book, ensuring a relaxed evening on the Mandovi."
  },
  {
    title: "Unlimited Buffet Dinner & Drinks- Pre-Paid and Without Hidden Charges",
    description: "Enjoy unlimited vegetarian and non-vegetarian food, Jain options on request and complimentary drinks."
  },
  {
    title: "Live Entertainment & Cruise Party",
    description: "Enjoy Bollywood DJ music, dance performances, Goan cultural shows, fun games and a laser light show."
  },
  {
    title: "Easy Booking & On-Board Assistance",
    description: "Get booking assistance and cruise details through WhatsApp, with on-board coordination during your experience."
  }
];

const luxuryCruiseDinnerPackage = {
  title: "Mandovi River Dinner Cruise Goa",
  price: "2,500 Per Person",
  rating: 4.8,
  reviews: 520,
  description:
    "Enjoy a memorable Dinner Cruise in Goa with a 4-hour luxury double-decker cruise on the Mandovi River. Experience sunset and night views, unlimited buffet dinner, live DJ music, cultural performances and casino ship sightseeing.",

  sections: [
    {
      title: "Cruise Experience",
      items: [
        "4-Hour Mandovi River Dinner Cruise",
        "Double-Decker Luxury Cruise Boat",
        "Open deck for scenic river views",
        "Evening & Night Cruise Experience",
        "Casino Ship Sightseeing"
      ],
    },
    {
      title: "Dining Experience",
      items: [
        "Unlimited veg & non-veg buffet dinner",
        "Jain food available on request",
        "2 complimentary drinks included",
        "Additional drinks available at bar counter",
      ],
    },
    {
      title: "Entertainment Schedule",
      items: [
        "Live Bollywood DJ music",
        "6–7 professional dance performances",
        "Goan & Portuguese cultural shows",
        "Fun games with spot prizes",
        "Laser light show finale",
      ],
    },
    {
      title: "Guest Experience & Facilities",
      items: [
        "Comfortable seating arrangement",
        "Welcome drinks on boarding",
        "Professional event hosting team",
        "Clean washroom facilities onboard",
        "Family-friendly environment",
      ],
    },
    {
      title: "Policies",
      items: [
        "Reporting time required before boarding",
        "Cancellation policy applicable",
        "Evening dress code recommended",
        "Birthday & anniversary arrangements available",
        "Outside food not allowed",
      ],
    },
  ],
};

const Faqs = [
  {
    id: 1,
    question: "What is the price of a dinner cruise in Goa?",
    answer:
      "The Luxury Dinner Cruise Party package starts at ₹2,500 per person. It includes a 4-hour double-decker Mandovi River cruise, unlimited buffet dinner, 2 complimentary drinks, live DJ music, dance performances and cultural entertainment",
  },
  {
    id: 2,
    question: "What is included in the Mandovi River Dinner Cruise package?",
    answer:
      "The package includes a 4-hour evening cruise, reserved dinner table seating, unlimited veg and non-veg buffet dinner, 2 complimentary drinks, live DJ, dance performances, cultural shows and casino ship sightseeing.",
  },
  {
    id: 3,
    question: "How long is the dinner cruise in Goa?",
    answer:
      "The cruise experience lasts approximately 4 hours on the Mandovi River, offering evening sightseeing, buffet dining and live entertainment.",
  },
  {
    id: 4,
    question: "Is this a sunset cruise or a night cruise in Goa?",
    answer:
      "It is an evening cruise experience that combines sunset and night views of the Mandovi River, depending on the boarding time and season.",
  },

  {
    id: 5,
    question: "Is food included in the Goa dinner cruise booking?",
    answer:
      "Yes. The package includes an unlimited vegetarian and non-vegetarian buffet dinner. Jain food options are also available on request.",
  },

 {
    id: 6,
    question: "Are drinks included in the dinner cruise package?",
    answer:
      "Yes. Two complimentary drinks are included in the package. Additional drinks can be purchased at the on-board bar counter.",
  },

  {
    id: 7,
    question: "What entertainment is available on the party cruise in Goa?",
    answer:
      "Guests can enjoy live Bollywood DJ music, 6–7 dance performances, Goan and Portuguese cultural shows, fun games, spot prizes and a laser light show finale.",
  },
 {
    id: 8,
    question: "Can couples and families book the Mandovi River cruise?",
    answer:
      "Yes. The dinner cruise is suitable for couples, families, friends and group outings looking for an evening of dining, sightseeing and entertainment.",
  },

  {
    id: 9,
    question: "Can I book the dinner cruise in Goa online?",
    answer:
      "Yes. You can enquire through WhatsApp to check availability, confirm the package price and complete your dinner cruise booking.",
  },


  {
    id: 10,
    question: "What is the boarding time and location for the dinner cruise?",
    answer:
      "The boarding time and reporting location should be confirmed at the time of booking. Contact our team on WhatsApp for the latest cruise schedule and boarding details.",
  },


 {
    id: 11,
    question: "Do I need to book the dinner cruise in advance?",
    answer:
      "Advance booking is recommended to check seat availability and secure your preferred cruise date.",
  },


];

const page = () => {

  const customText = `Hello, it’s great to know about goasportsadventure.in. Could you please guide me through the next steps to book the Dinner Cruise Party?`;
   const WHATSAPP_NUMBER = "917678464517";
          const encodedText = encodeURIComponent(customText);
          const whatsappUrl = `#form`;

  return (
    <div className=''>
<HeroBanner 
  desktopSrc="/dinner/desktop-hero.png"
  mobileSrc="/dinner/mobile.png"
  altText="Communication Masterclass Presentation"
  link={whatsappUrl}
/>
<AutoScrollCarousel
        items={adventureCards}
        speed={35}          // control speed
        direction="left"    // "left" or "right"
        pauseOnHover={true} // pause animation
        cardWidth={320}     // dynamic width
      />
       <TourPackage data={luxuryCruiseDinnerPackage} />

<section style={{ maxWidth: "1000px", margin: "0 auto", padding: "40px 20px" }}>
  <h3
    style={{
      textAlign: "center",
      fontSize: "28px",
      fontWeight: 700,
      marginBottom: "16px",
    }}
  >
    Planning a Dinner Cruise Party in Goa?
  </h3>

  <p
    style={{
      textAlign: "center",
      fontSize: "17px",
      lineHeight: 1.7,
      color: "#444",
      maxWidth: "800px",
      margin: "0 auto 28px",
    }}
  >
    Here's What Makes Your Cruise Experience Better:
  </p>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "20px",
    }}
  >
    {[
      {
        title: "Confirmed Table Seating",
        text: "Enjoy comfortable reserved table seating during your Mandovi River dinner cruise.",
      },
      {
        title: "Food & Drinks Included",
        text: "Enjoy an unlimited buffet dinner with 2 complimentary drinks as part of your package.",
      },
      {
        title: "Entertainment Throughout the Evening",
        text: "Experience live DJ music, dance performances, Goan cultural shows and a laser light show.",
      },
    ].map((item, index) => (
      <div
        key={item.title}
        style={{
          background: "#f7f9fc",
          borderRadius: "12px",
          padding: "24px 20px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "50%",
            background: "#2085b5",
            color: "#fff",
            fontWeight: 700,
            fontSize: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 14px",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
        <h4 style={{ margin: "0 0 10px", fontSize: "18px", fontWeight: 600 }}>
          {item.title}
        </h4>
        <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6, color: "#333" }}>
          {item.text}
        </p>
      </div>
    ))}
  </div>
</section>


<CommunicationMasterclass features={features} para="Do You Want to Avoid These" head="Common Dinner Cruise Party Mistakes?"/>
      {/* <AutoScrollVideos
      videos={[
        "/travel-bg-video.mp4",
        "/travel-bg-video.mp4",
        "/travel-bg-video.mp4",
        "/travel-bg-video.mp4",
      ]}
      speed={80}        // lower = faster
      direction="left"  // left or right
      pauseOnHover={true}
    /> */}
   <ServiceSection 
         title="WHY TOURISTS TRUST GOA SPORTS ADVENTURE"
         subtitle="Why Choose Our Luxury Dinner Cruise in Goa?
We Designed the Most Complete Dinner Cruise Party Combo"
         description="Enjoy more than just a boat ride. Our Mandovi River Dinner Cruise Package brings together dining, sightseeing and entertainment for a complete evening experience."
         features={serviceFeatures}
         ctaText="Get Instant Confirmation on WhatsApp"
         ctaLink="https://wa.me/917678464517?text=Hello, I came across goasportsadventure.in and would like to know more. Could you please guide me through the next steps to book the Luxury Cruise Dinner Party Package?" // Replace with your actual link
       />
     <Testimonials/>
    <StatsSection/>
    <StackedModules
        title="What’s Included in Your"
        highlightText="Dinner Cruise Party?"
        items={myData}
        xAxisLabel="Expertise"
        yAxisLabel="Effort"
        src="/dinner/luxury-special.png"
      />
    <HorizontalScrollTarget targets={targets} header="Who Should Book This Dinner Cruise Party?"/>
    <FAQSection
    title="General Questions"
    description="Everything you need to know before booking your Goa adventure."
    faqs={Faqs}
  />
<section id="form">
<DinnercruisepartyBookingform/>
</section>



    <FloatingContact />
   <Sticky
  title="Full Fun Dinner Cruise Party"
  oldPrice="₹2,700"
  newPrice="₹2,500"
  image="/dinner/poster.png"
  whatsappLink="https://wa.me/917678464517?text=Hello, I came across goasportsadventure.in and would like to know more. Could you please guide me through the next steps to book the Luxury Cruise Dinner Party Package?"
  accentColor="emerald"
    bannerText="Limited Time Offer - 16% Exclusive Discount"
/>
    </div>
  )
}

export default page