'use client';

export const dynamic = "force-dynamic";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Droplet,
  MapPin,
  Calendar,
  Clock,
  Building2,
  User,
  Mail,
  FileText,
  HeartHandshake,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import axiosInstance from '@/lib/axios';
import { useAuth } from '@/providers/AuthProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

export default function DonationRequestDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, sessionUser, loading: authLoading } = useAuth();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const currentUserEmail = user?.email || sessionUser?.email;
  const currentUserName = user?.name || sessionUser?.name;

  // Redirect to login ONLY after auth check finishes and user is not logged in
  useEffect(() => {
    if (!authLoading && !currentUserEmail) {
      router.replace('/login');
    }
  }, [authLoading, currentUserEmail, router]);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!currentUserEmail || !id) return;
      try {
        const res = await axiosInstance.get(`/donation-requests/${id}`);
        if (res.data?.success) {
          setRequest(res.data.data);
        }
      } catch (error) {
        toast.error('Failed to load donation request details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, currentUserEmail]);

  const handleConfirmDonation = async (e) => {
    e.preventDefault();
    try {
      setConfirming(true);
      const res = await axiosInstance.patch(`/donation-requests/status/${id}`, {
        donationStatus: 'inprogress',
        donorName: currentUserName,
        donorEmail: currentUserEmail,
      });

      if (res.data?.success) {
        setRequest(res.data.data);
        setModalOpen(false);
        toast.success('Thank you! You have confirmed to donate blood.');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to confirm donation.');
    } finally {
      setConfirming(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
      </div>
    );
  }

  if (!request) return null;
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50/60 py-10">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl space-y-6">
        <Button variant="ghost" onClick={() => router.back()} className="text-slate-600 hover:text-rose-600">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Requests
        </Button>

        <Card className="border-rose-100 shadow-lg overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-rose-600 to-rose-700 text-white p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <Badge className="bg-white/20 text-white hover:bg-white/30 uppercase tracking-wider">
                  Status: {request.donationStatus}
                </Badge>
                <CardTitle className="text-2xl sm:text-3xl font-extrabold pt-1">
                  Blood Needed for {request.recipientName}
                </CardTitle>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-rose-600 font-black text-2xl shadow-md shrink-0">
                {request.bloodGroup}
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-6 sm:p-8 space-y-6">
            {/* Hospital & Location Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-rose-600" /> Hospital Name
                </p>
                <p className="font-bold text-slate-900">{request.hospitalName}</p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-rose-600" /> District & Upazila
                </p>
                <p className="font-bold text-slate-900">
                  {request.recipientUpazila}, {request.recipientDistrict}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1 sm:col-span-2">
                <p className="text-xs font-semibold text-slate-500">Full Address Line</p>
                <p className="font-medium text-slate-800">{request.fullAddress}</p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-rose-600" /> Donation Date
                </p>
                <p className="font-bold text-slate-900">{request.donationDate}</p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100 space-y-1">
                <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-rose-600" /> Donation Time
                </p>
                <p className="font-bold text-slate-900">{request.donationTime}</p>
              </div>
            </div>

            {/* Request Message */}
            <div className="rounded-xl bg-rose-50/50 border border-rose-100 p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-rose-700 flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5" /> Request Message
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">{request.requestMessage}</p>
            </div>

            {/* Requester Info */}
            <div className="border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <User className="h-4 w-4 text-slate-400" /> Requested by: <strong>{request.requesterName}</strong>
              </span>
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400" /> {request.requesterEmail}
              </span>
            </div>

            {/* Donate Action Button & Modal */}
            {request.donationStatus === 'pending' ? (
              <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold h-12 text-base shadow-md">
                    <HeartHandshake className="mr-2 h-5 w-5" /> Donate Blood Now
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Confirm Blood Donation</DialogTitle>
                    <DialogDescription>
                      Please verify your donor details below. Confirming will change the request status to in-progress.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleConfirmDonation} className="space-y-4 py-2">
                    <div className="space-y-2">
                      <Label>Donor Name (Read Only)</Label>
                      <Input value={currentUserName || ''} readOnly className="bg-slate-50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Donor Email (Read Only)</Label>
                      <Input value={currentUserEmail || ''} readOnly className="bg-slate-50" />
                    </div>
                    <DialogFooter className="pt-2">
                      <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" disabled={confirming} className="bg-rose-600 hover:bg-rose-700 text-white">
                        {confirming ? 'Confirming...' : 'Confirm Donation'}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            ) : (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center text-sm font-semibold text-emerald-800">
                This donation request is currently <span className="uppercase">{request.donationStatus}</span>
                {request.donorName && ` (Donor: ${request.donorName})`}.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
