// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import './index.css'
import Login from './pages/Login'
import Register from './pages/Register'
import CreatorDashboard from './pages/CreatorDashBoard'
import AdminDashboard from './pages/AdminDashBoard'
import ProtectedRoute from './routes/ProtectedRoute'
import CreateCampaign from './pages/CreateCampaign'
import MyCampaigns from './pages/MyCampaign'
import CampaignDetails from './pages/CampaignDetails'
import CampaignList from './pages/CampaignList'
import ContributorDashboard from './pages/ContributorDashboard'
import CampaignDetailsPublic from './pages/CampaignDetailsPublic'
import DonationPage from './pages/DonationPage'
import MyDonations from './pages/MyDonations'
import DonationSuccess from './pages/DonationSuccess'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
  <Routes>

    {/* Public */}
    <Route path="/" element={<CampaignList />} />
    <Route path="/campaign/:id" element={<CampaignDetailsPublic />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    {/* Creator */}
    <Route
      path="/creator/dashboard"
      element={
        <ProtectedRoute allowedRoles={["CREATOR"]}>
          <CreatorDashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/creator/dashboard/create"
      element={
        <ProtectedRoute allowedRoles={["CREATOR"]}>
          <CreateCampaign />
        </ProtectedRoute>
      }
    />
    <Route
      path="/creator/campaigns"
      element={
        <ProtectedRoute allowedRoles={["CREATOR"]}>
          <MyCampaigns />
        </ProtectedRoute>
      }
    />
    <Route
      path="/creator/campaign/:id"
      element={
        <ProtectedRoute allowedRoles={["CREATOR"]}>
          <CampaignDetails />
        </ProtectedRoute>
      }
    />

    {/* Contributor */}
    <Route
      path="/contributor/dashboard"
      element={
        <ProtectedRoute allowedRoles={["CONTRIBUTOR"]}>
          <ContributorDashboard />
        </ProtectedRoute>
      }
    />

    {/* Admin */}
    <Route
      path="/admin/dashboard"
      element={
        <ProtectedRoute allowedRoles={["ADMIN"]}>
          <AdminDashboard />
        </ProtectedRoute>
      }
    />

    <Route path="/donate/:campaignId" element={<DonationPage />} />

    <Route path="/donation-success" element={<DonationSuccess />} />

    <Route path="/contributor/my-donations" element={<MyDonations />} />

    <Route path="/unauthorized" element={<h1>Unauthorized</h1>} />

  </Routes>
</BrowserRouter>

  </React.StrictMode>
)