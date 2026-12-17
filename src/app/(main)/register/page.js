'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Droplet, Loader2, Eye, EyeOff } from 'lucide-react';
import { signUp } from '@/lib/auth-client';
import axiosInstance from '@/lib/axios';
import { uploadImageToImgBB } from '@/lib/uploadImage';
import { bdLocations, districtsList, bloodGroups } from '@/data/bdLocations';
import { useAuth } from '@/providers/AuthProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export default function RegisterPage() {
  const router = useRouter();
  const { refreshProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bloodGroup: '',
    district: '',
    upazila: '',
    password: '',
    confirmPassword: '',
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const availableUpazilas = formData.district ? bdLocations[formData.district] || [] : [];

  const handleDistrictChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      district: value,
      upazila: '',
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return toast.error('Password and Confirm Password do not match!');
    }
    if (formData.password.length < 8) {
      return toast.error('Password must be at least 8 characters long!');
    }
    if (!formData.bloodGroup || !formData.district || !formData.upazila) {
      return toast.error('Please select blood group, district, and upazila!');
    }
    if (!avatarFile) {
      return toast.error('Please upload your profile avatar image!');
    }

    try {
      setSubmitting(true);
      const avatarUrl = await uploadImageToImgBB(avatarFile);

      const { error: authError } = await signUp.email({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        image: avatarUrl,
      });

      if (authError) {
        throw new Error(authError.message || 'Registration failed');
      }

      await axiosInstance.post('/users', {
        name: formData.name,
        email: formData.email,
        avatar: avatarUrl,
        bloodGroup: formData.bloodGroup,
        district: formData.district,
        upazila: formData.upazila,
        role: 'donor',
        status: 'active',
      });

      await refreshProfile();
      toast.success('Registration successful! Welcome to PulseDrop.');
      router.push('/dashboard');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || 'Registration failed!');
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-rose-50 via-white to-slate-50 px-4 py-12">
      <Card className="w-full max-w-2xl border-rose-100 shadow-xl shadow-rose-100/40">
        <CardHeader className="text-center space-y-2 pb-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-600 text-white shadow-md">
            <Droplet className="h-6 w-6 fill-current" />
          </div>
          <CardTitle className="text-2xl font-bold text-slate-900">Become a Lifesaving Donor</CardTitle>
          <CardDescription className="text-slate-600">
            Create your donor profile to connect with patients in need across Bangladesh
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., Tanvir Ahmed"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="donor@example.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="avatar">Profile Avatar (Image)</Label>
                <Input
                  id="avatar"
                  type="file"
                  accept="image/*"
                  required
                  onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                  className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-rose-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-rose-700 hover:file:bg-rose-100"
                />
              </div>

              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select
                  value={formData.bloodGroup}
                  onValueChange={(val) => setFormData({ ...formData, bloodGroup: val })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Blood Group" />
                  </SelectTrigger>
                  <SelectContent>
                    {bloodGroups.map((group) => (
                      <SelectItem key={group} value={group}>
                        {group}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>District</Label>
                <Select value={formData.district} onValueChange={handleDistrictChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select District" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {districtsList.map((district) => (
                      <SelectItem key={district} value={district}>
                        {district}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Upazila</Label>
                <Select
                  value={formData.upazila}
                  onValueChange={(val) => setFormData({ ...formData, upazila: val })}
                  disabled={!formData.district}
                >
                  <SelectTrigger>
                    <SelectValue placeholder={formData.district ? 'Select Upazila' : 'Select District First'} />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {availableUpazilas.map((upazila) => (
                      <SelectItem key={upazila} value={upazila}>
                        {upazila}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password (Min 8 chars)</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold h-11"
            >
              {submitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating Account...
                </span>
              ) : (
                'Register as Donor'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link href="/login" className="font-semibold text-rose-600 hover:underline">
              Login here
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
