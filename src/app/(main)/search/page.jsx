'use client';

import React, { useState } from 'react';
import { Search, Droplet, MapPin, Mail, Download, Loader2, Users } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import axiosInstance from '@/lib/axios';
import { bdLocations, districtsList, bloodGroups } from '@/data/bdLocations';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export default function SearchDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');
  const [donors, setDonors] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const availableUpazilas = district ? bdLocations[district] || [] : [];

  const handleDistrictChange = (val) => {
    setDistrict(val);
    setUpazila('');
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!bloodGroup && !district && !upazila) {
      return toast.error('Please select at least blood group or location to search!');
    }

    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (bloodGroup) params.append('bloodGroup', bloodGroup);
      if (district) params.append('district', district);
      if (upazila) params.append('upazila', upazila);

      const res = await axiosInstance.get(`/users/search?${params.toString()}`);
      if (res.data?.success) {
        setDonors(res.data.data || []);
        setHasSearched(true);
      }
    } catch (error) {
      toast.error('Failed to search donors. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (donors.length === 0) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(225, 29, 72);
    doc.text('PulseDrop - Matched Blood Donors List', 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(
      `Filter: Blood Group (${bloodGroup || 'All'}) | District (${district || 'All'}) | Upazila (${upazila || 'All'})`,
      14,
      28
    );

    const tableRows = donors.map((donor, idx) => [
      idx + 1,
      donor.name,
      donor.bloodGroup,
      `${donor.upazila}, ${donor.district}`,
      donor.email,
    ]);

    autoTable(doc, {
      startY: 34,
      head: [['#', 'Donor Name', 'Blood Group', 'Location', 'Email']],
      body: tableRows,
      headStyles: { fillColor: [225, 29, 72] },
    });

    doc.save(`blood-donors-${bloodGroup || 'list'}.pdf`);
    toast.success('Donor list downloaded as PDF!');
  };
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50/60 py-12">
      <div className="container mx-auto px-4 md:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Find Active <span className="text-rose-600">Blood Donors</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Select blood group, district, and upazila below to locate verified donors ready to help.
          </p>
        </div>

        {/* Search Form Card */}
        <Card className="border-rose-100 shadow-lg max-w-4xl mx-auto">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select value={bloodGroup} onValueChange={setBloodGroup}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Group" />
                  </SelectTrigger>
                  <SelectContent>
                    {bloodGroups.map((bg) => (
                      <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>District</Label>
                <Select value={district} onValueChange={handleDistrictChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select District" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {districtsList.map((dist) => (
                      <SelectItem key={dist} value={dist}>{dist}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Upazila</Label>
                <Select value={upazila} onValueChange={setUpazila} disabled={!district}>
                  <SelectTrigger>
                    <SelectValue placeholder={district ? 'Select Upazila' : 'District First'} />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {availableUpazilas.map((upa) => (
                      <SelectItem key={upa} value={upa}>{upa}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" disabled={loading} className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold h-10">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
                  <span className="flex items-center gap-2"><Search className="h-4 w-4" /> Search</span>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Results Section (Hidden until user searches) */}
        {hasSearched && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Users className="h-5 w-5 text-rose-600" />
                Matched Donors ({donors.length})
              </h2>

              {donors.length > 0 && (
                <Button onClick={handleDownloadPDF} variant="outline" className="border-rose-200 text-rose-700 hover:bg-rose-50">
                  <Download className="mr-2 h-4 w-4" />
                  Download Search Results (PDF)
                </Button>
              )}
            </div>

            {donors.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
                <Droplet className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-slate-800">No Matching Donors Found</h3>
                <p className="text-sm text-slate-500 mt-1">Try broadening your search by changing upazila or district.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {donors.map((donor) => (
                  <Card key={donor._id} className="border-slate-200/80 hover:border-rose-200 hover:shadow-md transition-all">
                    <CardContent className="p-6 flex items-center gap-4">
                      <Avatar className="h-16 w-16 border-2 border-rose-100 shrink-0">
                        <AvatarImage src={donor.avatar} alt={donor.name} />
                        <AvatarFallback className="bg-rose-600 text-white font-bold text-lg">
                          {donor.name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-bold text-slate-900 truncate">{donor.name}</h3>
                          <span className="inline-flex items-center rounded-md bg-rose-600 px-2.5 py-0.5 text-xs font-extrabold text-white shrink-0">
                            {donor.bloodGroup}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 flex items-center gap-1.5 truncate">
                          <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                          {donor.upazila}, {donor.district}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5 truncate">
                          <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          {donor.email}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
