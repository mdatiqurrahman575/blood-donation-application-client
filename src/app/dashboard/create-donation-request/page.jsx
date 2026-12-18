"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PlusCircle, ShieldAlert, Loader2 } from "lucide-react";
import axiosInstance from "@/lib/axios";
import { bdLocations, districtsList, bloodGroups } from "@/data/bdLocations";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function CreateDonationRequestPage() {
  const router = useRouter();
  const { user, sessionUser, status } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    recipientName: "",
    recipientDistrict: "",
    recipientUpazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    requestMessage: "",
  });

  const isBlocked = status === "blocked" || user?.status === "blocked";
  const availableUpazilas = formData.recipientDistrict
    ? bdLocations[formData.recipientDistrict] || []
    : [];

  const handleDistrictChange = (val) => {
    setFormData((prev) => ({
      ...prev,
      recipientDistrict: val,
      recipientUpazila: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isBlocked) {
      return toast.error(
        "Your account is blocked! You cannot create a donation request.",
      );
    }
    if (
      !formData.bloodGroup ||
      !formData.recipientDistrict ||
      !formData.recipientUpazila
    ) {
      return toast.error(
        "Please select blood group, recipient district, and upazila!",
      );
    }

    try {
      setSubmitting(true);
      const payload = {
        requesterName: user?.name || sessionUser?.name,
        requesterEmail: user?.email || sessionUser?.email,
        ...formData,
      };

      const res = await axiosInstance.post("/donation-requests", payload);
      if (res.data?.success) {
        toast.success("Blood donation request created successfully!");
        router.push("/dashboard/my-donation-requests");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to create donation request.",
      );
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {isBlocked && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-red-800">
          <ShieldAlert className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-sm">Account Restricted (Blocked)</h4>
            <p className="text-xs mt-0.5">
              Your account has been blocked by an administrator. Blocked users
              are not permitted to create new blood donation requests.
            </p>
          </div>
        </div>
      )}

      <Card className="border-rose-100 shadow-sm">
        <CardHeader className="border-b border-slate-100">
          <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <PlusCircle className="h-6 w-6 text-rose-600" />
            Create Blood Donation Request
          </CardTitle>
          <CardDescription>
            Provide accurate hospital and patient details so nearby donors can
            respond quickly.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Read-only Requester Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Requester Name (Read Only)</Label>
                <Input
                  readOnly
                  value={user?.name || sessionUser?.name || ""}
                  className="bg-slate-100 text-slate-600"
                />
              </div>
              <div className="space-y-2">
                <Label>Requester Email (Read Only)</Label>
                <Input
                  readOnly
                  value={user?.email || sessionUser?.email || ""}
                  className="bg-slate-100 text-slate-600"
                />
              </div>
            </div>

            {/* Recipient Name & Blood Group */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recName">Recipient Name</Label>
                <Input
                  id="recName"
                  placeholder="Patient's full name"
                  required
                  disabled={isBlocked}
                  value={formData.recipientName}
                  onChange={(e) =>
                    setFormData({ ...formData, recipientName: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select
                  disabled={isBlocked}
                  value={formData.bloodGroup}
                  onValueChange={(val) =>
                    setFormData({ ...formData, bloodGroup: val })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Blood Group" />
                  </SelectTrigger>
                  <SelectContent>
                    {bloodGroups.map((bg) => (
                      <SelectItem key={bg} value={bg}>
                        {bg}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Recipient District & Upazila */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Recipient District</Label>
                <Select
                  disabled={isBlocked}
                  value={formData.recipientDistrict}
                  onValueChange={handleDistrictChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select District" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {districtsList.map((dist) => (
                      <SelectItem key={dist} value={dist}>
                        {dist}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Recipient Upazila</Label>
                <Select
                  disabled={isBlocked || !formData.recipientDistrict}
                  value={formData.recipientUpazila}
                  onValueChange={(val) =>
                    setFormData({ ...formData, recipientUpazila: val })
                  }
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={
                        formData.recipientDistrict
                          ? "Select Upazila"
                          : "Select District First"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {availableUpazilas.map((upa) => (
                      <SelectItem key={upa} value={upa}>
                        {upa}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Hospital Name & Full Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hospName">Hospital Name</Label>
                <Input
                  id="hospName"
                  placeholder="e.g., Dhaka Medical College Hospital"
                  required
                  disabled={isBlocked}
                  value={formData.hospitalName}
                  onChange={(e) =>
                    setFormData({ ...formData, hospitalName: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullAddr">Full Address Line</Label>
                <Input
                  id="fullAddr"
                  placeholder="e.g., Zahir Raihan Rd, Dhaka"
                  required
                  disabled={isBlocked}
                  value={formData.fullAddress}
                  onChange={(e) =>
                    setFormData({ ...formData, fullAddress: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Donation Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="donDate">Donation Date</Label>
                <Input
                  id="donDate"
                  type="date"
                  required
                  disabled={isBlocked}
                  value={formData.donationDate}
                  onChange={(e) =>
                    setFormData({ ...formData, donationDate: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="donTime">Donation Time</Label>
                <Input
                  id="donTime"
                  type="time"
                  required
                  disabled={isBlocked}
                  value={formData.donationTime}
                  onChange={(e) =>
                    setFormData({ ...formData, donationTime: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Request Message */}
            <div className="space-y-2">
              <Label htmlFor="reqMsg">
                Request Message (Why blood is needed)
              </Label>
              <Textarea
                id="reqMsg"
                rows={4}
                placeholder="Explain patient condition, ward/cabin number, and urgency..."
                required
                disabled={isBlocked}
                value={formData.requestMessage}
                onChange={(e) =>
                  setFormData({ ...formData, requestMessage: e.target.value })
                }
              />
            </div>

            <Button
              type="submit"
              disabled={submitting || isBlocked}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold h-11"
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" /> Submitting
                  Request...
                </span>
              ) : (
                "Request Blood"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
