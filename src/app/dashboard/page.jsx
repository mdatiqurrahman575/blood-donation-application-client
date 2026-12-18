'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Loader2 } from 'lucide-react';
import axiosInstance from '@/lib/axios';
import { useAuth } from '@/providers/AuthProvider';
import { Button } from '@/components/ui/button';
import DonationRequestsTable from '@/components/dashboard/DonationRequestsTable';
import AdminStatsView from '@/components/dashboard/AdminStatsView';

export default function DashboardHomePage() {
  const { user, sessionUser, role } = useAuth();
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const email = user?.email || sessionUser?.email;
  const displayName = user?.name || sessionUser?.name || 'Hero';

  const fetchRecentDonorRequests = useCallback(async () => {
    if (role !== 'donor' || !email) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/donation-requests/my-requests/${email}?page=1&limit=3`);
      if (res.data?.success) {
        setRecentRequests(res.data.data || []);
      }
    } catch (error) {
      console.error('Failed to load recent requests:', error);
    } finally {
      setLoading(false);
    }
  }, [role, email]);

  useEffect(() => {
    fetchRecentDonorRequests();
  }, [fetchRecentDonorRequests]);

  return (
    <div className="space-y-8">
      {/* Welcome Banner Section */}
      <div className="rounded-2xl bg-gradient-to-r from-rose-600 to-rose-700 p-6 sm:p-8 text-white shadow-lg shadow-rose-200/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-rose-200 flex items-center gap-1.5">
              <HeartHandshake className="h-4 w-4" /> PulseDrop Dashboard
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Welcome back, {displayName}!
            </h1>
            <p className="text-sm text-rose-100 max-w-xl">
              {role === 'donor'
                ? 'Thank you for being a lifesaving donor. Track your recent blood requests or create a new one below.'
                : 'Monitor community blood requests, funding progress, and platform activity in real time.'}
            </p>
          </div>
        </div>
      </div>

      {/* Role-Based Dashboard Content */}
      {role === 'admin' || role === 'volunteer' ? (
        <AdminStatsView />
      ) : loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
        </div>
      ) : (
        /* Donor Section: Hidden if user has not made any request yet */
        recentRequests.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Your Recent Donation Requests</h2>
            </div>

            <DonationRequestsTable
              requests={recentRequests}
              onRefresh={fetchRecentDonorRequests}
              showControls={false}
              canEditDelete={true}
            />

            <div className="pt-2">
              <Button asChild className="bg-rose-600 hover:bg-rose-700 text-white font-semibold">
                <Link href="/dashboard/my-donation-requests" className="flex items-center gap-2">
                  View My All Request
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        )
      )}
    </div>
  );
}
