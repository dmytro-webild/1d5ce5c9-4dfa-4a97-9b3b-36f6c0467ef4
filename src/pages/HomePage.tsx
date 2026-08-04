import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesTaggedCards from '@/components/sections/features/FeaturesTaggedCards';
import HeroBrand from '@/components/sections/hero/HeroBrand';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TestimonialRatingCards from '@/components/sections/testimonial/TestimonialRatingCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBrand
      brand="Din bil förtjänar professionell omsorg."
      description="Komplett bilservice, reparationer och bilvård för alla bilmärken och modeller. Lita på Glädjens – uppskattade av våra kunder med över 5 stjärnor i betyg."
      primaryButton={{
        text: "Boka service idag",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Läs mer om oss",
        href: "#about",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-man-wearing-protective-equipment_23-2149714276.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="Kvalitet i varje detalj"
      descriptions={[
        "Glädjens Biltvätt och Bilverkstad AB är din lokala partner i Upplands Väsby för allt som rör bilen. Vi kombinerar gedigen yrkeskunskap med modern teknik för att säkerställa högsta kvalitet.",
        "Vi servar alla bilmärken och modeller. Vår ambition är att göra bilägandet så enkelt och smidigt som möjligt, oavsett om det rör sig om en rutinservice eller avancerad reparation.",
        "Med våra höga kundbetyg och långa erfarenhet strävar vi efter att inte bara möta utan överträffa dina förväntningar.",
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="services" data-section="services">
    <SectionErrorBoundary name="services">
          <FeaturesTaggedCards
      tag="Våra Tjänster"
      title="Expertis för din bil"
      description="Vi erbjuder ett komplett utbud av tjänster för att din bil ska prestera på topp."
      items={[
        {
          tag: "Underhåll",
          title: "Bilservice",
          description: "Fullständig service enligt tillverkarens instruktioner för bibehållen nybilsgaranti.",
          primaryButton: {
            text: "Läs mer",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/blonde-sucessful-business-woman-speak-by-phone-near-her-car-wash-service-car_496169-320.jpg",
        },
        {
          tag: "Reparation",
          title: "Bilreparation",
          description: "Fackmannamässig reparation av chassi, motor och bromssystem.",
          primaryButton: {
            text: "Läs mer",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/male-car-mechanic-working-car-repair-shop_23-2150367551.jpg",
        },
        {
          tag: "Bilvård",
          title: "Rekonditionering",
          description: "Professionell bilvård som får din bil att skina och behåller dess andrahandsvärde.",
          primaryButton: {
            text: "Läs mer",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-woman-talking_23-2150171288.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialRatingCards
      tag="Kundomdömen"
      title="Uppskattade av våra kunder"
      description="Vi är stolta över att ha över 5 stjärnor i betyg från våra nöjda kunder."
      testimonials={[
        {
          id: "1",
          name: "Erik Svensson",
          role: "Bilägare",
          quote: "Fantastisk service och trevligt bemötande. Rekommenderas varmt!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3705.jpg",
        },
        {
          id: "2",
          name: "Anna Lindholm",
          role: "Företagare",
          quote: "Proffsigt arbete på vår företagsbil. Snabba och pålitliga.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-positive-businesswoman_1098-3531.jpg",
        },
        {
          id: "3",
          name: "Mikael Holm",
          role: "Bilentusiast",
          quote: "Mycket kunnig verkstad. Kommer absolut tillbaka.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/girl-totally-confident-assured-deal-already-her-hands-showing-okay-ok-gesture-smiling-lucky-self-assured-holding-hand-pocket-successful-businesswoman-happy-everything-alright_176420-35523.jpg",
        },
        {
          id: "4",
          name: "Sara Berg",
          role: "Småbarnsförälder",
          quote: "Alltid smidig bokning och bra pris. Toppenställe!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/family-enjoying-car-trip_23-2149401828.jpg",
        },
        {
          id: "5",
          name: "Johan Ek",
          role: "Pendlar",
          quote: "Bilen gick igenom besiktningen felfritt efter service här.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/studio-shot-attractive-young-student-laughing-good-joke_273609-12354.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Resultat"
      title="Varför välja oss?"
      description="Kvalitet och trygghet i varje besök."
      metrics={[
        {
          value: "15+",
          title: "Års erfarenhet",
          features: [
            "Mångårig kompetens",
            "Bred expertis",
          ],
        },
        {
          value: "5.0",
          title: "Genomsnittsbetyg",
          features: [
            "Över 500 omdömen",
            "Verifierad kvalitet",
          ],
        },
        {
          value: "100%",
          title: "Nöjda kunder",
          features: [
            "Garanti på arbete",
            "Transparenta priser",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Frågor & Svar"
      title="Vanliga frågor"
      description="Här har vi samlat svar på de vanligaste frågorna vi får från våra kunder."
      items={[
        {
          question: "Behöver jag boka tid i förväg?",
          answer: "Ja, vi rekommenderar att du bokar tid för att säkerställa att vi har resurser för din bil vid det tillfälle som passar dig bäst.",
        },
        {
          question: "Servar ni alla bilmärken?",
          answer: "Absolut, vi utför service på alla märken och modeller enligt tillverkarens instruktioner.",
        },
        {
          question: "Kan jag få prisförslag innan?",
          answer: "Självklart, vi ger alltid ett prisförslag baserat på det arbete som ska utföras så att du vet vad det kommer att kosta.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/cheerful-girl-delivering-parcel-customer_23-2147767720.jpg"
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Kontakt"
      text="Redo att boka service? Kontakta oss idag för ett prisförslag eller tidsbokning."
      primaryButton={{
        text: "Boka nu",
        href: "tel:08123456",
      }}
      secondaryButton={{
        text: "Kontakta oss",
        href: "mailto:info@gladjen.se",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
