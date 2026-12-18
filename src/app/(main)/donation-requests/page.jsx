'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Droplet, MapPin, Calendar, Clock, Eye, Loader2, HeartPulse } from 'lucide-react';
import axiosInstance from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function PendingDonationRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPendingRequests = async () => {
      try {
        const res = await axiosInstance.get('/donation-requests?status=pending&limit=50');
        if (res.data?.success) {
          setRequests(res.data.data || []);
        }
      } catch (error) {
        console.error('Failed to fetch pending requests:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPendingRequests();
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50/60 py-12">
      <div className="container mx-auto px-4 md:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
            <HeartPulse className="h-3.5 w-3.5" /> Urgent Requests
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Pending <span className="text-rose-600">Blood Donation</span> Requests
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Step forward to save a life. Click &ldquo;View Details&rdquo; on any request to confirm your donation.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 max-w-lg mx-auto">
            <Droplet className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-slate-800">No Pending Requests Right Now</h3>
            <p className="text-sm text-slate-500 mt-1">All current blood requests have been fulfilled or are in progress.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((req) => (
              <Card key={req._id} className="border-slate-200/80 hover:border-rose-300 transition-all hover:shadow-md flex flex-col justify-between">
                <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Recipient</p>
                    <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{req.recipientName}</h3>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-600 text-white font-extrabold text-sm shadow-sm shrink-0">
                    {req.bloodGroup}
                  </span>
                </CardHeader>

                <CardContent className="space-y-2.5 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                    <span className="truncate">{req.recipientUpazila}, {req.recipientDistrict}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{req.donationDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{req.donationTime}</span>
                  </div>
                  <div className="pt-1">
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 capitalize">
                      {req.donationStatus}
                    </Badge>
                  </div>
                </CardContent>

                <CardFooter className="pt-2">
                  <Button asChild className="w-full bg-slate-900 hover:bg-rose-600 text-white transition-colors">
                    <Link href={`/donation-requests/${req._id}`} className="flex items-center gap-2">
                      <Eye className="h-4 w-4" /> View Details
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
