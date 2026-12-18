'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { ListChecks, Loader2 } from 'lucide-react';
import axiosInstance from '@/lib/axios';
import { useAuth } from '@/providers/AuthProvider';
import DonationRequestsTable from '@/components/dashboard/DonationRequestsTable';

export default function MyDonationRequestsPage() {
  const { user, sessionUser } = useAuth();
  const [requests, setRequests] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPage: 1 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const email = user?.email || sessionUser?.email;

  const fetchMyRequests = useCallback(async () => {
    if (!email) return;
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: String(page), limit: '6' });
      if (statusFilter !== 'all') params.append('status', statusFilter);

      const res = await axiosInstance.get(`/donation-requests/my-requests/${email}?${params.toString()}`);
      if (res.data?.success) {
        setRequests(res.data.data || []);
        setMeta(res.data.meta || { page: 1, totalPage: 1 });
      }
    } catch (error) {
      console.error('Failed to fetch my requests:', error);
    } finally {
      setLoading(false);
    }
  }, [email, page, statusFilter]);

  useEffect(() => {
    fetchMyRequests();
  }, [fetchMyRequests]);

  const handleFilterChange = (val) => {
    setStatusFilter(val);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2">
          <ListChecks className="h-7 w-7 text-rose-600" />
          My Donation Requests
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Manage all blood donation requests created by you, filter by status, and track donor responses.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
        </div>
      ) : (
        <DonationRequestsTable
          requests={requests}
          meta={meta}
          statusFilter={statusFilter}
          onStatusFilterChange={handleFilterChange}
          onPageChange={setPage}
          onRefresh={fetchMyRequests}
          showControls={true}
          canEditDelete={true}
        />
      )}
    </div>
  );
}
