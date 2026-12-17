// Content for each service page, one file per service, keyed by slug.
import aiMlAutomation from "./ai-ml-automation";
import appDevelopment from "./app-development";
import brandingDesign from "./branding-design";
import crmDevelopment from "./crm-development";
import customSoftwareDevelopment from "./custom-software-development";
import digitalMarketingSeo from "./digital-marketing-seo";
import websiteDevelopment from "./website-development";
// Focused solution pages (see data/solutions.js).
import webApplicationDevelopment from "./web-application-development";
import ecommerceWebsiteDevelopment from "./ecommerce-website-development";
import androidAppDevelopment from "./android-app-development";
import iosAppDevelopment from "./ios-app-development";
import mvpDevelopment from "./mvp-development";
import dashboardDevelopment from "./dashboard-development";
import fieldSalesTrackingApp from "./field-sales-tracking-app";
import clinicManagementSoftware from "./clinic-management-software";
import whatsappBusinessApiAutomation from "./whatsapp-business-api-automation";

export const servicePages = {
  "website-development": websiteDevelopment,
  "app-development": appDevelopment,
  "crm-development": crmDevelopment,
  "custom-software-development": customSoftwareDevelopment,
  "ai-ml-automation": aiMlAutomation,
  "digital-marketing-seo": digitalMarketingSeo,
  "branding-design": brandingDesign,
  "web-application-development": webApplicationDevelopment,
  "ecommerce-website-development": ecommerceWebsiteDevelopment,
  "android-app-development": androidAppDevelopment,
  "ios-app-development": iosAppDevelopment,
  "mvp-development": mvpDevelopment,
  "dashboard-development": dashboardDevelopment,
  "field-sales-tracking-app": fieldSalesTrackingApp,
  "clinic-management-software": clinicManagementSoftware,
  "whatsapp-business-api-automation": whatsappBusinessApiAutomation
};
