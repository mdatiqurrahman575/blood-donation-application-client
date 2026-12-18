'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Pencil, Loader2, ArrowLeft } from 'lucide-react';
import axiosInstance from '@/lib/axios';
import { bdLocations, districtsList, bloodGroups } from '@/data/bdLocations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export default function UpdateDonationRequestPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [formData, setFormData] = useState({
    recipientName: '',
    recipientDistrict: '',
    recipientUpazila: '',
    hospitalName: '',
    fullAddress: '',
    bloodGroup: '',
    donationDate: '',
    donationTime: '',
    requestMessage: '',
  });

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const res = await axiosInstance.get(`/donation-requests/${id}`);
        if (res.data?.success && res.data.data) {
          const d = res.data.data;
          setFormData({
            recipientName: d.recipientName || '',
            recipientDistrict: d.recipientDistrict || '',
            recipientUpazila: d.recipientUpazila || '',
            hospitalName: d.hospitalName || '',
            fullAddress: d.fullAddress || '',
            bloodGroup: d.bloodGroup || '',
            donationDate: d.donationDate || '',
            donationTime: d.donationTime || '',
            requestMessage: d.requestMessage || '',
          });
        }
      } catch (error) {
        toast.error('Failed to load request data.');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchRequest();
  }, [id]);

  const availableUpazilas = formData.recipientDistrict ? bdLocations[formData.recipientDistrict] || [] : [];

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      const res = await axiosInstance.patch(`/donation-requests/${id}`, formData);
      if (res.data?.success) {
        toast.success('Donation request updated successfully!');
        router.back();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to update request.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <Button variant="ghost" onClick={() => router.back()} className="text-slate-600">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>

      <Card className="border-rose-100 shadow-sm">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Pencil className="h-5 w-5 text-rose-600" /> Update Donation Request
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Recipient Name</Label>
                <Input
                  required
                  value={formData.recipientName}
                  onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select value={formData.bloodGroup} onValueChange={(v) => setFormData({ ...formData, bloodGroup: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {bloodGroups.map((bg) => <SelectItem key={bg} value={bg}>{bg}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Recipient District</Label>
                <Select
                  value={formData.recipientDistrict}
                  onValueChange={(v) => setFormData({ ...formData, recipientDistrict: v, recipientUpazila: '' })}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent className="max-h-60">
                    {districtsList.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Recipient Upazila</Label>
                <Select value={formData.recipientUpazila} onValueChange={(v) => setFormData({ ...formData, recipientUpazila: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent className="max-h-60">
                    {availableUpazilas.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Hospital Name</Label>
                <Input
                  required
                  value={formData.hospitalName}
                  onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Full Address</Label>
                <Input
                  required
                  value={formData.fullAddress}
                  onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Donation Date</Label>
                <Input
                  type="date"
                  required
                  value={formData.donationDate}
                  onChange={(e) => setFormData({ ...formData, donationDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Donation Time</Label>
                <Input
                  type="time"
                  required
                  value={formData.donationTime}
                  onChange={(e) => setFormData({ ...formData, donationTime: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Request Message</Label>
              <Textarea
                rows={3}
                required
                value={formData.requestMessage}
                onChange={(e) => setFormData({ ...formData, requestMessage: e.target.value })}
              />
            </div>
            <Button type="submit" disabled={updating} className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold">
              {updating ? 'Updating...' : 'Update Donation Request'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
