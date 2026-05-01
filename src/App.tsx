import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Landing from "./routes/Landing";

import Signup from "./routes/auth/Signup";
import Signin from "./routes/auth/Signin";
import OnboardRoute from "./routes/auth/OnboardRoute";
import InviteLanding from "./routes/auth/InviteLanding";
import MarketingRoute from "./routes/marketing/MarketingRoute";
import MARKETING_PAGES from "./routes/marketing/pages";

import SponsorLayout from "./routes/sponsor/SponsorLayout";
import SponsorOverview from "./routes/sponsor/SponsorOverview";
import SponsorCampaigns from "./routes/sponsor/SponsorCampaigns";
import SponsorCampaignDetail from "./routes/sponsor/SponsorCampaignDetail";
import SponsorNewCampaign from "./routes/sponsor/SponsorNewCampaign";
import SponsorRoster from "./routes/sponsor/SponsorRoster";
import SponsorApprovals from "./routes/sponsor/SponsorApprovals";
import SponsorPayments from "./routes/sponsor/SponsorPayments";
import SponsorAnalytics from "./routes/sponsor/SponsorAnalytics";
import SponsorBrandKit from "./routes/sponsor/SponsorBrandKit";
import SponsorSettings from "./routes/sponsor/SponsorSettings";
import SponsorDiscover from "./routes/sponsor/SponsorDiscover";
import SponsorCompare from "./routes/sponsor/SponsorCompare";

import UniversityLayout from "./routes/university/UniversityLayout";
import UniversityOverview from "./routes/university/UniversityOverview";
import UniversityRoster from "./routes/university/UniversityRoster";
import UniversityDeals from "./routes/university/UniversityDeals";
import UniversityFlagged from "./routes/university/UniversityFlagged";
import UniversityApprovals from "./routes/university/UniversityApprovals";
import UniversityCompliance from "./routes/university/UniversityCompliance";
import UniversityPlaybook from "./routes/university/UniversityPlaybook";
import UniversitySettings from "./routes/university/UniversitySettings";

import AthleteLayout from "./routes/athlete/AthleteLayout";
import AthleteHome from "./routes/athlete/AthleteHome";
import AthleteOpportunities from "./routes/athlete/AthleteOpportunities";
import AthleteDeals from "./routes/athlete/AthleteDeals";
import AthleteDealBrief from "./routes/athlete/AthleteDealBrief";
import AthleteStudio from "./routes/athlete/AthleteStudio";
import AthleteEarnings from "./routes/athlete/AthleteEarnings";
import AthleteProfile from "./routes/athlete/AthleteProfile";
import AthleteSafety from "./routes/athlete/AthleteSafety";
import AthleteSettings from "./routes/athlete/AthleteSettings";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/invite/:token" element={<InviteLanding />} />
        <Route path="/onboard/:role" element={<OnboardRoute />} />

        {MARKETING_PAGES.map((page) => (
          <Route
            key={page.path}
            path={`/${page.path}`}
            element={<MarketingRoute path={page.path} />}
          />
        ))}

        <Route path="/sponsor" element={<SponsorLayout />}>
          <Route index element={<SponsorOverview />} />
          <Route path="campaigns" element={<SponsorCampaigns />} />
          <Route path="campaigns/new" element={<SponsorNewCampaign />} />
          <Route path="campaigns/:id" element={<SponsorCampaignDetail />} />
          <Route path="discover" element={<SponsorDiscover />} />
          <Route path="compare" element={<SponsorCompare />} />
          <Route path="roster" element={<SponsorRoster />} />
          <Route path="roster/:id" element={<SponsorRoster />} />
          <Route path="approvals" element={<SponsorApprovals />} />
          <Route path="approvals/:id" element={<SponsorApprovals />} />
          <Route path="payments" element={<SponsorPayments />} />
          <Route path="analytics" element={<SponsorAnalytics />} />
          <Route path="brand-kit" element={<SponsorBrandKit />} />
          <Route path="settings" element={<SponsorSettings />} />
        </Route>

        <Route path="/university" element={<UniversityLayout />}>
          <Route index element={<UniversityOverview />} />
          <Route path="roster" element={<UniversityRoster />} />
          <Route path="roster/:id" element={<UniversityRoster />} />
          <Route path="deals" element={<UniversityDeals />} />
          <Route path="flagged" element={<UniversityFlagged />} />
          <Route path="flagged/:id" element={<UniversityFlagged />} />
          <Route path="approvals" element={<UniversityApprovals />} />
          <Route path="compliance" element={<UniversityCompliance />} />
          <Route path="playbook" element={<UniversityPlaybook />} />
          <Route path="settings" element={<UniversitySettings />} />
        </Route>

        <Route path="/athlete" element={<AthleteLayout />}>
          <Route index element={<AthleteHome />} />
          <Route path="opportunities" element={<AthleteOpportunities />} />
          <Route path="opportunities/:id" element={<AthleteOpportunities />} />
          <Route path="deals" element={<AthleteDeals />} />
          <Route path="deals/:dealId/brief" element={<AthleteDealBrief />} />
          <Route path="studio" element={<AthleteStudio />} />
          <Route path="earnings" element={<AthleteEarnings />} />
          <Route path="profile" element={<AthleteProfile />} />
          <Route path="safety" element={<AthleteSafety />} />
          <Route path="settings" element={<AthleteSettings />} />
        </Route>
      </Routes>
    </>
  );
}
