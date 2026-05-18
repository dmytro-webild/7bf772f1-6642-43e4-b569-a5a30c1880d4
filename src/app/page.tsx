"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Moon, Sparkles, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="large"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Legacy Cafe"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Experience the Finest Hookah in Town"
      description="Legacy Cafe and Lounge is your go-to destination for relaxation, great conversation, and the smoothest hookah experience."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@alexr",
          testimonial: "Best hookah in town, hands down. Atmosphere is perfect.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-beard-arabian-man-glasses-military-jacket-smoking-hookah-street-bar-arab-model-having-rest-looking-phone_627829-2763.jpg?_wi=1",
          imageAlt: "luxury hookah lounge atmosphere",
        },
        {
          name: "Sam K.",
          handle: "@samk",
          testimonial: "Staff treats us like family every single time.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/one-woman-enjoying-cozy-comfort-by-flames-generated-by-ai_188544-15306.jpg?_wi=1",
          imageAlt: "luxury hookah lounge atmosphere",
        },
        {
          name: "Maria J.",
          handle: "@mariaj",
          testimonial: "My favorite late-night spot to unwind after work.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-woman-relaxing-by-vaping-from-hookah-bar_23-2149191857.jpg",
          imageAlt: "luxury hookah lounge atmosphere",
        },
        {
          name: "Jordan P.",
          handle: "@jordanp",
          testimonial: "Love the cozy couches and the variety of flavors.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-yummy-choco-eclairs-with-cup-tea-white-cake-dessert-biscuits_140725-124402.jpg?_wi=1",
          imageAlt: "luxury hookah lounge atmosphere",
        },
        {
          name: "Taylor B.",
          handle: "@taylorb",
          testimonial: "Great vibes, friendly management. Definitely coming back.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/old-man-with-tablet-sitting-sofa_23-2147689467.jpg?_wi=1",
          imageAlt: "luxury hookah lounge atmosphere",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/stylish-beard-arabian-man-glasses-military-jacket-smoking-hookah-street-bar-arab-model-having-rest-looking-phone_627829-2763.jpg?_wi=2"
      imageAlt="Luxurious lounge interior"
      showDimOverlay={true}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiley-man-couch-drinking-coffee_23-2148560389.jpg",
          alt: "Happy regular customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-girl-using-nebulizer_23-2150535933.jpg",
          alt: "Satisfied lounge guest",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-woman-sitting-resting_23-2147727681.jpg",
          alt: "Frequent visitor portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-man-sitting-home_23-2149879834.jpg",
          alt: "Customer relaxing",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-with-her-two-male-friends-drinking-drinks-restaurant_23-2147883660.jpg",
          alt: "Friend group enjoying the cafe",
        },
      ]}
      avatarText="Join 500+ happy guests"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Your Home Away From Home"
      description="At Legacy Cafe and Lounge, we pride ourselves on providing a welcoming environment for friends and families. Whether you're here to play card games, watch the big game, or just enjoy a relaxing evening by our fireplace, we guarantee a premium experience."
      imageSrc="http://img.b2bpic.net/free-photo/one-woman-enjoying-cozy-comfort-by-flames-generated-by-ai_188544-15306.jpg?_wi=2"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Card Games",
          description: "Challenge your friends to a game and make it a night.",
          buttonIcon: "Gamepad2",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-party_23-2148115797.jpg",
        },
        {
          title: "Sports Watching",
          description: "Never miss the action on our high-quality displays.",
          buttonIcon: "Tv",
          imageSrc: "http://img.b2bpic.net/free-photo/people-enjoying-night-out-together_23-2149173634.jpg",
        },
        {
          title: "Cozy Atmosphere",
          description: "Relax on our couches near the warmth of our fireplace.",
          buttonIcon: "Flame",
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-vaping-from-hookah-bar_23-2149194164.jpg",
        },
        {
          title: "Friendly Staff",
          description: "Our team treats every guest like family.",
          buttonIcon: "Heart",
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-vaping-from-hookah-bar_23-2149194149.jpg",
        },
      ]}
      title="Everything You Need to Relax"
      description="We offer more than just hookah. Enjoy a complete social experience in our lounge."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Signature Hookah",
          price: "$25",
          variant: "Premium Blend",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-yummy-choco-eclairs-with-cup-tea-white-cake-dessert-biscuits_140725-124402.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Fresh Smoothie",
          price: "$8",
          variant: "Mixed Fruit",
          imageSrc: "http://img.b2bpic.net/free-photo/arrangement-with-tasty-strawberry-juice_23-2148785304.jpg",
        },
        {
          id: "3",
          name: "Gourmet Coffee",
          price: "$5",
          variant: "Brewed",
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-vaping-from-hookah-bar_23-2149194221.jpg",
        },
        {
          id: "4",
          name: "Handmade Desserts",
          price: "$7",
          variant: "Sweet Treats",
          imageSrc: "http://img.b2bpic.net/free-photo/watermelon-jam-glass-porcelain-jar-served-with-different-sweets_140725-10673.jpg",
        },
        {
          id: "5",
          name: "Snack Platter",
          price: "$12",
          variant: "Savory",
          imageSrc: "http://img.b2bpic.net/free-photo/hookah-with-mixed-fruits-wooden-board-cocktails-side-view_141793-12246.jpg",
        },
        {
          id: "6",
          name: "Iced Tea",
          price: "$6",
          variant: "Refreshing",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-fruits-smoothie_23-2148527305.jpg",
        },
      ]}
      title="Indulge in Our Flavors"
      description="Try our curated selection of refreshments and treats."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "15+",
          title: "Hookah Flavors",
          description: "Unique blends curated for you.",
          icon: Sparkles,
        },
        {
          id: "m2",
          value: "500+",
          title: "Happy Guests",
          description: "Joining us every single week.",
          icon: Users,
        },
        {
          id: "m3",
          value: "24/7",
          title: "Service Energy",
          description: "Late-night friendly vibes.",
          icon: Moon,
        },
      ]}
      title="Why People Choose Us"
      description="Numbers speak to our community's trust and love."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah W.",
          handle: "@sarahw",
          testimonial: "The staff really does treat you like family here.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/old-man-with-tablet-sitting-sofa_23-2147689467.jpg?_wi=2",
        },
        {
          id: "t2",
          name: "Mark D.",
          handle: "@markd",
          testimonial: "Great variety of flavors and a really cool atmosphere.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-women-outdoors_23-2148965333.jpg",
        },
        {
          id: "t3",
          name: "Elena P.",
          handle: "@elenap",
          testimonial: "I love the late-night hours, super convenient.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cute-elegant-calm-happy-woman-green-summer-dress-sits-with-coffee-cafe-enjoying-morning_343596-3668.jpg",
        },
        {
          id: "t4",
          name: "Chris B.",
          handle: "@chrisb",
          testimonial: "Awesome spot for groups of friends.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-sitting-cafe-drinking-coffee-working-computer_1303-30732.jpg",
        },
        {
          id: "t5",
          name: "Jessie T.",
          handle: "@jessiet",
          testimonial: "The best hookah in town without a doubt.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-enjoying-new-year-party-with-his-family_23-2149173260.jpg",
        },
      ]}
      showRating={true}
      title="What Guests Say"
      description="Our community is the heart of the Legacy experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do you serve alcohol?",
          content: "No, we do not serve alcohol. We specialize in hookah, coffee, and refreshments.",
        },
        {
          id: "q2",
          title: "Are walk-ins welcome?",
          content: "Absolutely! We welcome groups and walk-ins anytime.",
        },
        {
          id: "q3",
          title: "Do you have late-night hours?",
          content: "Yes, we are a perfect late-night spot for you to relax.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about your visit."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "canvas-reveal",
      }}
      text="Ready to visit Legacy Cafe and Lounge? Come join us for a relaxing night out."
      buttons={[
        {
          text: "Call to Book",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/man-smoking-fruit-hookah-from-pipe-shisha-lounge_140725-508.jpg"
      logoText="Legacy Cafe"
      columns={[
        {
          title: "Navigate",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
