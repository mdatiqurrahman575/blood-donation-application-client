'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ListChecks, Loader2 } from 'lucide-react';
import axiosInstance from '@/lib/axios';
import { useAuth } from '@/providers/AuthProvider';
import DonationRequestsTable from '@/components/dashboard/DonationRequestsTable';

export default function AllBloodDonationRequestsPage() {
  const { role, loading: authLoading } = useAuth();
  const router = useRouter();

  const [requests, setRequests] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPage: 1 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Restrict access to Admin and Volunteer only
  useEffect(() => {
    if (!authLoading && role !== 'admin' && role !== 'volunteer') {
      router.replace('/dashboard');
    }
  }, [authLoading, role, router]);

  const fetchAllRequests = useCallback(async () => {
    if (role !== 'admin' && role !== 'volunteer') return;
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: String(page), limit: '8' });
      if (statusFilter !== 'all') params.append('status', statusFilter);

      const res = await axiosInstance.get(`/donation-requests?${params.toString()}`);
      if (res.data?.success) {
        setRequests(res.data.data || []);
        setMeta(res.data.meta || { page: 1, totalPage: 1 });
      }
    } catch (error) {
      console.error('Failed to fetch all blood requests:', error);
    } finally {
      setLoading(false);
    }
  }, [role, page, statusFilter]);

  useEffect(() => {
    fetchAllRequests();
  }, [fetchAllRequests]);

  const handleFilterChange = (val) => {
    setStatusFilter(val);
    setPage(1);
  };

  if (authLoading || (role !== 'admin' && role !== 'volunteer')) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2">
          <ListChecks className="h-7 w-7 text-rose-600" />
          All Blood Donation Requests
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {role === 'admin'
            ? 'Manage, edit, delete, and update status for all blood donation requests across the platform.'
            : 'Monitor all blood donation requests and update donation statuses.'}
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
          onRefresh={fetchAllRequests}
          showControls={true}
          canEditDelete={role === 'admin'}
        />
      )}
    </div>
  );
}
