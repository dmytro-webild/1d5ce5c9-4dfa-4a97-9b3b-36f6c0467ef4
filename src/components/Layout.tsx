import FooterBrand from '@/components/sections/footer/FooterBrand';
import NavbarCentered from '@/components/ui/NavbarCentered';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Om oss",
    "href": "#about"
  },
  {
    "name": "Tjänster",
    "href": "#services"
  },
  {
    "name": "Omdömen",
    "href": "#testimonials"
  },
  {
    "name": "Kontakt",
    "href": "#contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Metrics",
    "href": "#metrics"
  },
  {
    "name": "Faq",
    "href": "#faq"
  }
];

  return (
    <StyleProvider buttonVariant="expand" siteBackground="gridDots" heroBackground="gradientBars">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarCentered
      logo="https://storage.googleapis.com/webild/users/user_3HRTXEpAsmBVS8LBh6Yy3w7B8AU/uploaded-1785846293065-yhrtt4p0.png"
      ctaButton={{
        text: "Boka service",
        href: "tel:073-958 80 04",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterBrand
      brand="Glädjens Biltvätt och Bilverkstad AB"
      columns={[
        {
          items: [
            {
              label: "Tjänster",
              href: "#services",
            },
            {
              label: "Om oss",
              href: "#about",
            },
            {
              label: "Kontakt",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Integritetspolicy",
              href: "#",
            },
            {
              label: "Villkor",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
