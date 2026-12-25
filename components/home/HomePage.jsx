import "@/styles/homepage.css";
import Automation from "@/components/home/Automation";
import Choose from "@/components/home/Choose";
import Contact from "@/components/home/Contact";
import Cost from "@/components/home/Cost";
import Faqs from "@/components/home/Faqs";
import FirstPaint from "@/components/home/FirstPaint";
import FirstStep from "@/components/home/FirstStep";
import Guides from "@/components/home/Guides";
import Hero from "@/components/home/Hero";
import HomeMotion from "@/components/home/HomeMotion";
import Industries from "@/components/home/Industries";
import LiveBuild from "@/components/home/LiveBuild";
import Services from "@/components/home/Services";
import Places from "@/components/home/Places";
import Problems from "@/components/home/Problems";
import Systems from "@/components/home/Systems";
import Technology from "@/components/home/Technology";

// The home page. Text and links: data/home.js. Styles: styles/homepage.css
// (wd-).
// Motion: HomeMotion.jsx, ScrollScenes.jsx and the small client components
// imported above; everything is readable without any of them.

export default function HomePage() {
  return (
    <div className="wd" suppressHydrationWarning>
      <FirstPaint />

      {/* ---------- 1 and 2. Hero, figures, technology strip ---------- */}
      <Hero />

      {/* ---------- 3. Services ---------- */}
      <Services />

      {/* ---------- 4. AI and automation ---------- */}
      <Automation />

      {/* ---------- 5. Industries ---------- */}
      <Industries />

      {/* ---------- 6. Live build ---------- */}
      <LiveBuild />

      {/* ---------- 7. Products ---------- */}
      <Systems />

      {/* ---------- 8. Problems and fixes ---------- */}
      <Problems />

      {/* ---------- 9. Technology ---------- */}
      <Technology />

      {/* ---------- 10. Banner ---------- */}
      <FirstStep />

      {/* ---------- 11. How to choose ---------- */}
      <Choose />

      {/* ---------- 12. Cost and time ---------- */}
      <Cost />

      {/* ---------- 13. Places ---------- */}
      <Places />

      {/* ---------- 14. Guides ---------- */}
      <Guides />

      {/* ---------- 15. Questions ---------- */}
      <Faqs />

      {/* ---------- 16. Enquiry ---------- */}
      <Contact />
      <HomeMotion />
    </div>
  );
}
