import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import App from "./App.jsx";

import CommitteePage from "./pages/CommitteePage.jsx";
import BidOverviewPage from "./pages/BidOverviewPage.jsx";
import WinnerSelectPage from "./pages/WinnerSelectPage.jsx";
import SummaryPage from "./pages/SummaryPage.jsx";
import VerifyOtpPage from "./pages/VerifyOtpPage.jsx";
import VendorRevisePage from "./pages/VendorRevisePage.jsx";
import CommitteeVerifyPage from "./pages/CommitteeVerifyPage.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Layout */}
        <Route element={<App />}>
          <Route path="/committee" element={<CommitteePage />} />

          <Route path="/committee/verify" element={<CommitteeVerifyPage />} />

          <Route path="/status" element={<BidOverviewPage />} />
          <Route path="/winner" element={<WinnerSelectPage />} />
          <Route path="/summary" element={<SummaryPage />} />
          <Route path="/verify" element={<VerifyOtpPage />} />
          <Route path="/vendor/revise" element={<VendorRevisePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
