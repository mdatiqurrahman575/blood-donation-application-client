// "use client";

// import React, { useEffect, useState } from "react";
// import {
//   Edit3,
//   Save,
//   X,
//   Loader2,
//   ShieldAlert,
//   CheckCircle2,
// } from "lucide-react";
// import axiosInstance from "@/lib/axios";
// import { uploadImageToImgBB } from "@/lib/uploadImage";
// import { bdLocations, districtsList, bloodGroups } from "@/data/bdLocations";
// import { useAuth } from "@/providers/AuthProvider";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { toast } from "sonner";

// export default function ProfilePage() {
//   const { user, refreshProfile } = useAuth();
//   const [isEditing, setIsEditing] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [newAvatarFile, setNewAvatarFile] = useState(null);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     avatar: "",
//     bloodGroup: "",
//     district: "",
//     upazila: "",
//   });

//   useEffect(() => {
//     if (user) {
//       setFormData({
//         name: user.name || "",
//         email: user.email || "",
//         avatar: user.avatar || "",
//         bloodGroup: user.bloodGroup || "",
//         district: user.district || "",
//         upazila: user.upazila || "",
//       });
//     }
//   }, [user]);

//   const availableUpazilas = formData.district
//     ? bdLocations[formData.district] || []
//     : [];

//   const handleDistrictChange = (val) => {
//     setFormData((prev) => ({
//       ...prev,
//       district: val,
//       upazila: "",
//     }));
//   };

//   const handleCancelEdit = () => {
//     if (user) {
//       setFormData({
//         name: user.name || "",
//         email: user.email || "",
//         avatar: user.avatar || "",
//         bloodGroup: user.bloodGroup || "",
//         district: user.district || "",
//         upazila: user.upazila || "",
//       });
//     }
//     setNewAvatarFile(null);
//     setIsEditing(false);
//   };

//   const handleSaveProfile = async (e) => {
//     e.preventDefault();
//     if (
//       !formData.name ||
//       !formData.bloodGroup ||
//       !formData.district ||
//       !formData.upazila
//     ) {
//       return toast.error("Please fill in all required fields!");
//     }

//     try {
//       setSaving(true);
//       let updatedAvatar = formData.avatar;

//       if (newAvatarFile) {
//         updatedAvatar = await uploadImageToImgBB(newAvatarFile);
//       }

//       const res = await axiosInstance.patch(`/users/profile/${user.email}`, {
//         name: formData.name,
//         avatar: updatedAvatar,
//         bloodGroup: formData.bloodGroup,
//         district: formData.district,
//         upazila: formData.upazila,
//       });

//       if (res.data?.success) {
//         await refreshProfile();
//         setNewAvatarFile(null);
//         setIsEditing(false); // Return form to locked initial state
//         toast.success("Profile updated successfully!");
//       }
//     } catch (error) {
//       toast.error(
//         error?.response?.data?.message || "Failed to update profile!",
//       );
//     } finally {
//       setSaving(false);
//     }
//   };
//   if (!user) return null;

//   return (
//     <div className="max-w-3xl mx-auto space-y-6">
//       <Card className="border-rose-100 shadow-sm overflow-hidden">
//         {/* Top Banner & Action Button */}
//         <div className="h-28 bg-gradient-to-r from-rose-600 to-rose-700" />
//         <CardHeader className="relative pt-0 pb-6 px-6 sm:px-8 border-b border-slate-100">
//           <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12">
//             <div className="flex items-end gap-4">
//               <Avatar className="h-24 w-24 border-4 border-white shadow-md">
//                 <AvatarImage src={formData.avatar} alt={formData.name} />
//                 <AvatarFallback className="bg-rose-600 text-white text-2xl font-bold">
//                   {formData.name?.charAt(0)?.toUpperCase()}
//                 </AvatarFallback>
//               </Avatar>
//               <div className="pb-1">
//                 <CardTitle className="text-2xl font-bold text-slate-900">
//                   {user.name}
//                 </CardTitle>
//                 <div className="flex items-center gap-2 mt-1">
//                   <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100 capitalize">
//                     {user.role}
//                   </Badge>
//                   <Badge
//                     variant="outline"
//                     className={`capitalize flex items-center gap-1 ${
//                       user.status === "active"
//                         ? "border-emerald-200 bg-emerald-50 text-emerald-700"
//                         : "border-red-200 bg-red-50 text-red-700"
//                     }`}
//                   >
//                     {user.status === "active" ? (
//                       <CheckCircle2 className="h-3 w-3" />
//                     ) : (
//                       <ShieldAlert className="h-3 w-3" />
//                     )}
//                     {user.status}
//                   </Badge>
//                 </div>
//               </div>
//             </div>

//             {/* Edit / Save Toggle Buttons on Top */}
//             <div className="flex items-center gap-2">
//               {!isEditing ? (
//                 <Button
//                   type="button"
//                   onClick={() => setIsEditing(true)}
//                   className="bg-rose-600 hover:bg-rose-700 text-white font-semibold"
//                 >
//                   <Edit3 className="mr-2 h-4 w-4" />
//                   Edit Profile
//                 </Button>
//               ) : (
//                 <>
//                   <Button
//                     type="button"
//                     variant="outline"
//                     onClick={handleCancelEdit}
//                     disabled={saving}
//                   >
//                     <X className="mr-1.5 h-4 w-4" />
//                     Cancel
//                   </Button>
//                   <Button
//                     type="submit"
//                     form="profile-update-form"
//                     disabled={saving}
//                     className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
//                   >
//                     {saving ? (
//                       <span className="flex items-center gap-1.5">
//                         <Loader2 className="h-4 w-4 animate-spin" /> Saving...
//                       </span>
//                     ) : (
//                       <span className="flex items-center gap-1.5">
//                         <Save className="h-4 w-4" /> Save Changes
//                       </span>
//                     )}
//                   </Button>
//                 </>
//               )}
//             </div>
//           </div>
//         </CardHeader>

//         <CardContent className="p-6 sm:p-8">
//           <form
//             id="profile-update-form"
//             onSubmit={handleSaveProfile}
//             className="space-y-5"
//           >
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               <div className="space-y-2">
//                 <Label htmlFor="profName">Full Name</Label>
//                 <Input
//                   id="profName"
//                   disabled={!isEditing}
//                   value={formData.name}
//                   onChange={(e) =>
//                     setFormData({ ...formData, name: e.target.value })
//                   }
//                   className="disabled:opacity-80 disabled:bg-slate-50"
//                 />
//               </div>

//               {/* Email is ALWAYS disabled even in edit mode */}
//               <div className="space-y-2">
//                 <Label htmlFor="profEmail">
//                   Email Address (Cannot be changed)
//                 </Label>
//                 <Input
//                   id="profEmail"
//                   disabled
//                   value={formData.email}
//                   className="bg-slate-100 text-slate-500 cursor-not-allowed"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label>Blood Group</Label>
//                 <Select
//                   disabled={!isEditing}
//                   value={formData.bloodGroup}
//                   onValueChange={(val) =>
//                     setFormData({ ...formData, bloodGroup: val })
//                   }
//                 >
//                   <SelectTrigger className="disabled:opacity-80 disabled:bg-slate-50">
//                     <SelectValue placeholder="Select Blood Group" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {bloodGroups.map((bg) => (
//                       <SelectItem key={bg} value={bg}>
//                         {bg}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               {isEditing && (
//                 <div className="space-y-2">
//                   <Label htmlFor="profAvatar">
//                     Update Avatar Image (Optional)
//                   </Label>
//                   <Input
//                     id="profAvatar"
//                     type="file"
//                     accept="image/*"
//                     onChange={(e) =>
//                       setNewAvatarFile(e.target.files?.[0] || null)
//                     }
//                     className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-rose-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-rose-700"
//                   />
//                 </div>
//               )}

//               <div className="space-y-2">
//                 <Label>District</Label>
//                 <Select
//                   disabled={!isEditing}
//                   value={formData.district}
//                   onValueChange={handleDistrictChange}
//                 >
//                   <SelectTrigger className="disabled:opacity-80 disabled:bg-slate-50">
//                     <SelectValue placeholder="Select District" />
//                   </SelectTrigger>
//                   <SelectContent className="max-h-60">
//                     {districtsList.map((dist) => (
//                       <SelectItem key={dist} value={dist}>
//                         {dist}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div className="space-y-2">
//                 <Label>Upazila</Label>
//                 <Select
//                   disabled={!isEditing || !formData.district}
//                   value={formData.upazila}
//                   onValueChange={(val) =>
//                     setFormData({ ...formData, upazila: val })
//                   }
//                 >
//                   <SelectTrigger className="disabled:opacity-80 disabled:bg-slate-50">
//                     <SelectValue placeholder="Select Upazila" />
//                   </SelectTrigger>
//                   <SelectContent className="max-h-60">
//                     {availableUpazilas.map((upa) => (
//                       <SelectItem key={upa} value={upa}>
//                         {upa}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import {
  Edit3,
  Save,
  X,
  Loader2,
  ShieldAlert,
  CheckCircle2,
} from "lucide-react";
import axiosInstance from "@/lib/axios";
import { uploadImageToImgBB } from "@/lib/uploadImage";
import { bdLocations, districtsList, bloodGroups } from "@/data/bdLocations";
import { useAuth } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function ProfilePage() {
  const { user, sessionUser, refreshProfile } = useAuth();
  const activeUser = user || sessionUser;
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newAvatarFile, setNewAvatarFile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    avatar: "",
    bloodGroup: "",
    district: "",
    upazila: "",
  });

  useEffect(() => {
    if (activeUser) {
      setFormData({
        name: activeUser.name || "",
        email: activeUser.email || "",
        avatar: activeUser.avatar || activeUser.image || "",
        bloodGroup: activeUser.bloodGroup || "O+",
        district: activeUser.district || "Dhaka",
        upazila: activeUser.upazila || "Dhanmondi",
      });
    }
  }, [activeUser]);

  const availableUpazilas = formData.district
    ? bdLocations[formData.district] || []
    : [];

  const handleDistrictChange = (val) => {
    setFormData((prev) => ({
      ...prev,
      district: val,
      upazila: "",
    }));
  };

  const handleCancelEdit = () => {
    if (activeUser) {
      setFormData({
        name: activeUser.name || "",
        email: activeUser.email || "",
        avatar: activeUser.avatar || activeUser.image || "",
        bloodGroup: activeUser.bloodGroup || "O+",
        district: activeUser.district || "Dhaka",
        upazila: activeUser.upazila || "Dhanmondi",
      });
    }
    setNewAvatarFile(null);
    setIsEditing(false);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.bloodGroup ||
      !formData.district ||
      !formData.upazila
    ) {
      return toast.error("Please fill in all required fields!");
    }

    try {
      setSaving(true);
      let updatedAvatar = formData.avatar;

      if (newAvatarFile) {
        updatedAvatar = await uploadImageToImgBB(newAvatarFile);
      }

      const res = await axiosInstance.patch(
        `/users/profile/${activeUser.email}`,
        {
          name: formData.name,
          avatar: updatedAvatar,
          bloodGroup: formData.bloodGroup,
          district: formData.district,
          upazila: formData.upazila,
        },
      );

      if (res.data?.success) {
        await refreshProfile();
        setNewAvatarFile(null);
        setIsEditing(false);
        toast.success("Profile updated successfully!");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update profile!",
      );
    } finally {
      setSaving(false);
    }
  };

  if (!activeUser) return null;
  const userRole = activeUser.role || "donor";
  const userStatus = activeUser.status || "active";

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="border-rose-100 shadow-sm overflow-hidden">
        {/* Top Banner & Action Button */}
        <div className="h-28 bg-gradient-to-r from-rose-600 to-rose-700" />
        <CardHeader className="relative pt-0 pb-6 px-6 sm:px-8 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12">
            <div className="flex items-end gap-4">
              <Avatar className="h-24 w-24 border-4 border-white shadow-md">
                <AvatarImage src={formData.avatar} alt={formData.name} />
                <AvatarFallback className="bg-rose-600 text-white text-2xl font-bold">
                  {formData.name?.charAt(0)?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="pb-1">
                <CardTitle className="text-2xl font-bold text-slate-900">
                  {activeUser.name}
                </CardTitle>
                <div className="flex items-center gap-2 mt-1">
                  <Badge className="bg-rose-100 text-rose-700 hover:bg-rose-100 capitalize">
                    {userRole}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`capitalize flex items-center gap-1 ${
                      userStatus === "active"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-red-200 bg-red-50 text-red-700"
                    }`}
                  >
                    {userStatus === "active" ? (
                      <CheckCircle2 className="h-3 w-3" />
                    ) : (
                      <ShieldAlert className="h-3 w-3" />
                    )}
                    {userStatus}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Edit / Save Toggle Buttons on Top */}
            <div className="flex items-center gap-2">
              {!isEditing ? (
                <Button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-semibold"
                >
                  <Edit3 className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                    disabled={saving}
                  >
                    <X className="mr-1.5 h-4 w-4" />
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    form="profile-update-form"
                    disabled={saving}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
                  >
                    {saving ? (
                      <span className="flex items-center gap-1.5">
                        <Loader2 className="h-4 w-4 animate-spin" /> Saving...
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <Save className="h-4 w-4" /> Save Changes
                      </span>
                    )}
                  </Button>
                </>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6 sm:p-8">
          <form
            id="profile-update-form"
            onSubmit={handleSaveProfile}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="profName">Full Name</Label>
                <Input
                  id="profName"
                  disabled={!isEditing}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="disabled:opacity-80 disabled:bg-slate-50"
                />
              </div>

              {/* Email is ALWAYS disabled even in edit mode */}
              <div className="space-y-2">
                <Label htmlFor="profEmail">
                  Email Address (Cannot be changed)
                </Label>
                <Input
                  id="profEmail"
                  disabled
                  value={formData.email}
                  className="bg-slate-100 text-slate-500 cursor-not-allowed"
                />
              </div>

              <div className="space-y-2">
                <Label>Blood Group</Label>
                <Select
                  disabled={!isEditing}
                  value={formData.bloodGroup}
                  onValueChange={(val) =>
                    setFormData({ ...formData, bloodGroup: val })
                  }
                >
                  <SelectTrigger className="disabled:opacity-80 disabled:bg-slate-50">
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

              {isEditing && (
                <div className="space-y-2">
                  <Label htmlFor="profAvatar">
                    Update Avatar Image (Optional)
                  </Label>
                  <Input
                    id="profAvatar"
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setNewAvatarFile(e.target.files?.[0] || null)
                    }
                    className="cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-rose-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-rose-700"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label>District</Label>
                <Select
                  disabled={!isEditing}
                  value={formData.district}
                  onValueChange={handleDistrictChange}
                >
                  <SelectTrigger className="disabled:opacity-80 disabled:bg-slate-50">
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
                <Label>Upazila</Label>
                <Select
                  disabled={!isEditing || !formData.district}
                  value={formData.upazila}
                  onValueChange={(val) =>
                    setFormData({ ...formData, upazila: val })
                  }
                >
                  <SelectTrigger className="disabled:opacity-80 disabled:bg-slate-50">
                    <SelectValue placeholder="Select Upazila" />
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
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
