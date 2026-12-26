
import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Phone,
  MapPin,
  Building2,
  Map,
  Hash,
  Edit3,
  Save,
  X,
  LoaderCircle,
  ShieldCheck,
  Zap,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Home,
} from "lucide-react";
import { Link } from "react-router-dom";

// Change this URL if your backend uses a different port.
const API_URL = "https://monster-engry-drink.onrender.com/auth";

const emptyProfile = {
  name: "",
  phoneno: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

export default function Profile() {
  const [profile, setProfile] = useState(emptyProfile);
  const [formData, setFormData] = useState(emptyProfile);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [exists, setExists] = useState(false);
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Axios instance
  const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Fetch logged-in user's profile
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");
      console.log("Fetching profile...");
      
      const response = await api.get("/profile");
      console.log("Profile fetch response:", response);
      
      const data =
        response.data.profile ||
        response.data.profileExists.user?.profile ||
        response.data.profileExists ||
        response.data.profileExists.data 
       console.log("Profile data fetched:", data);
      if (response.data.success === false || !data?.name || data.profileExists === null) {
        setExists(false);
        return;
      }

      setProfile({
        ...emptyProfile,
        ...data,
      });

      setFormData({
        ...emptyProfile,
        ...data,
      });
      setExists(true);
    } catch (err) {
      console.error("Profile fetch error:", err);

      if (err.response?.status === 404) {
        setExists(false);
      } else if (err.response?.status === 401) {
        setError("Please login to view your profile.");
      } else {
        setError(
          err.response?.data?.message ||
          "Unable to load your profile. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validate form
  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your full name.";

    if (!/^[6-9]\d{9}$/.test(formData.phoneno)) {
      return "Enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.address.trim()) return "Please enter your address.";

    if (!formData.city.trim()) return "Please enter your city.";

    if (!formData.state.trim()) return "Please enter your state.";

    if (!/^\d{6}$/.test(formData.pincode)) {
      return "Enter a valid 6-digit PIN code.";
    }

    return "";
  };

  // Create or update profile
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);

      let response;
        console.log("Form data being sent:", formData);
      if (exists) {
        response = await api.post("/UpdateProfile", formData);
      } else {
        response = await api.post("/Profile", formData);
      }
     console.log("Profile save response:", response);
      const savedProfile =
        response.data.profile ||
        response.data.user?.profile ||
        response.data.data?.profile ||
        response.data.data.profileExists
        formData;

      setProfile({
        ...emptyProfile,
        ...savedProfile,
      });

      setFormData({
        ...emptyProfile,
        ...savedProfile,
      });

      setExists(true);
      setEditing(false);

      setMessage(
        exists
          ? "Your profile has been updated successfully!"
          : "Your profile has been created successfully!"
      );
    } catch (err) {
      console.error("Profile save error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to save your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    {
      name: "name",
      label: "Full Name",
      placeholder: "Enter your full name",
      icon: UserRound,
      type: "text",
    },
    {
      name: "phoneno",
      label: "Phone Number",
      placeholder: "10-digit mobile number",
      icon: Phone,
      type: "tel",
    },
    {
      name: "address",
      label: "Complete Address",
      placeholder: "House no, street, area, landmark",
      icon: Home,
      type: "text",
    },
    {
      name: "city",
      label: "City",
      placeholder: "Enter your city",
      icon: Building2,
      type: "text",
    },
    {
      name: "state",
      label: "State",
      placeholder: "Enter your state",
      icon: Map,
      type: "text",
    },
    {
      name: "pincode",
      label: "PIN Code",
      placeholder: "6-digit PIN code",
      icon: Hash,
      type: "text",
    },
  ];

  const showForm = !exists || editing;

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080a08] flex flex-col items-center justify-center text-[#a5ff00]">
        <LoaderCircle className="animate-spin" size={40} />
        <p className="mt-5 text-xs font-black tracking-[4px]">
          LOADING YOUR PROFILE
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080a08] text-white relative overflow-hidden">

      {/* Background effects */}
      <div className="fixed top-[-200px] left-[20%] w-[400px] h-[400px] bg-[#a5ff00]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-200px] right-[-100px] w-[400px] h-[400px] bg-green-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 px-6 md:px-12 py-5 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <span className="text-3xl text-[#a5ff00] font-black">Ⅲ</span>
          <span className="font-black tracking-[2px] text-lg">
            MONSTER
            <span className="block text-[#a5ff00] text-[9px] tracking-[5px]">
              ENERGY
            </span>
          </span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-xs font-bold tracking-widest text-gray-400 hover:text-[#a5ff00] transition"
        >
          <ArrowLeft size={16} />
          BACK TO HOME
        </Link>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-5 py-12 md:py-20">

        {/* Page heading */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-[#a5ff00] text-xs font-black tracking-[4px] mb-4">
            <Zap size={15} fill="currentColor" />
            MEMBER ZONE
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            MY <span className="text-[#a5ff00]">PROFILE.</span>
          </h1>

          <p className="text-gray-500 mt-4 text-sm md:text-base">
            Manage your personal information and delivery address.
          </p>
        </div>

        {/* Notifications */}
        <AnimatePresence>
          {(message || error) && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mb-6 p-4 rounded-xl flex items-center gap-3 border ${
                error
                  ? "bg-red-500/10 border-red-500/30 text-red-400"
                  : "bg-[#a5ff00]/10 border-[#a5ff00]/30 text-[#a5ff00]"
              }`}
            >
              {error ? (
                <AlertCircle size={19} />
              ) : (
                <CheckCircle2 size={19} />
              )}

              <p className="text-sm font-medium">{error || message}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">

          {/* CREATE / EDIT FORM */}
          {showForm ? (
            <motion.section
              key="profile-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-[0.75fr_1.25fr] gap-8"
            >

              {/* Side panel */}
              <div className="bg-[#101410] border border-white/10 rounded-2xl p-8 flex flex-col justify-between min-h-[300px]">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-[#a5ff00]/10 flex items-center justify-center text-[#a5ff00] mb-7">
                    <UserRound size={32} />
                  </div>

                  <h2 className="text-3xl font-black mb-4">
                    {exists ? "UPDATE YOUR PROFILE" : "CREATE YOUR PROFILE"}
                  </h2>

                  <p className="text-gray-500 text-sm leading-7">
                    {exists
                      ? "Keep your information up to date so your account details and delivery address stay accurate."
                      : "Complete your profile to make your Monster Energy member experience smoother."}
                  </p>
                </div>

                <div className="mt-10 flex items-center gap-3 text-[#a5ff00]">
                  <ShieldCheck size={22} />
                  <span className="text-xs font-bold tracking-widest">
                    YOUR DETAILS ARE PROTECTED
                  </span>
                </div>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="bg-[#101410] border border-white/10 rounded-2xl p-6 md:p-9"
              >
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h2 className="text-xl font-black">
                      PERSONAL INFORMATION
                    </h2>
                    <p className="text-gray-500 text-xs mt-2">
                      Fill in all the required fields.
                    </p>
                  </div>

                  {exists && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(false);
                        setFormData(profile);
                        setError("");
                      }}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
                    >
                      <X size={19} />
                    </button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {fields.map((field) => {
                    const Icon = field.icon;

                    return (
                      <div
                        key={field.name}
                        className={
                          field.name === "address"
                            ? "md:col-span-2"
                            : ""
                        }
                      >
                        <label className="text-xs text-gray-400 font-bold tracking-wider block mb-2">
                          {field.label.toUpperCase()}
                        </label>

                        <div className="relative">
                          <Icon
                            size={17}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a5ff00]"
                          />

                          <input
                            type={field.type}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            required
                            maxLength={
                              field.name === "phone" ? 10 :
                              field.name === "pinCode" ? 6 :
                              undefined
                            }
                            className="w-full bg-[#080a08] border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm text-white outline-none transition focus:border-[#a5ff00]/70 focus:ring-1 focus:ring-[#a5ff00]/20 placeholder:text-gray-600"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-3 mt-9">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 min-w-[180px] bg-[#a5ff00] hover:bg-[#b8ff40] disabled:opacity-50 text-black font-black text-xs tracking-widest rounded-xl py-4 flex justify-center items-center gap-2 transition"
                  >
                    {saving ? (
                      <>
                        <LoaderCircle className="animate-spin" size={17} />
                        SAVING...
                      </>
                    ) : (
                      <>
                        <Save size={17} />
                        {exists ? "UPDATE PROFILE" : "CREATE PROFILE"}
                      </>
                    )}
                  </button>

                  {exists && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(false);
                        setFormData(profile);
                        setError("");
                      }}
                      className="px-6 py-4 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/5"
                    >
                      CANCEL
                    </button>
                  )}
                </div>
              </form>
            </motion.section>

          ) : (

            /* PROFILE DETAILS */
            <motion.section
              key="profile-details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl"
            >
              <div className="bg-[#101410] border border-white/10 rounded-2xl overflow-hidden">

                {/* Profile banner */}
                <div className="h-36 bg-gradient-to-r from-[#182414] via-[#243c18] to-[#0b100a] relative">
                  <div className="absolute right-8 top-7 text-[#a5ff00]/20">
                    <Zap size={90} />
                  </div>

                  <span className="absolute left-8 bottom-5 text-xs font-black tracking-[4px] text-[#a5ff00]">
                    MONSTER MEMBER
                  </span>
                </div>

                {/* Avatar */}
                <div className="px-7 md:px-10 pb-10">
                  <div className="flex flex-wrap items-end justify-between gap-5 -mt-12 mb-10 relative">
                    <div className="w-24 h-24 rounded-2xl border-4 border-[#101410] bg-[#a5ff00] flex items-center justify-center text-black shadow-xl">
                      <UserRound size={45} />
                    </div>

                    <button
                      onClick={() => {
                        setFormData(profile);
                        setEditing(true);
                        setMessage("");
                        setError("");
                      }}
                      className="bg-[#a5ff00] text-black font-black text-xs tracking-widest px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-[#b8ff40] transition"
                    >
                      <Edit3 size={16} />
                      EDIT PROFILE
                    </button>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-black uppercase">
                    {profile.name}
                  </h2>

                  <p className="text-[#a5ff00] text-xs tracking-[3px] font-bold mt-2">
                    VERIFIED MEMBER DETAILS
                  </p>

                  <div className="h-px bg-white/10 my-9" />

                  <h3 className="font-black tracking-widest text-sm mb-6">
                    PERSONAL DETAILS
                  </h3>

                  <div className="grid md:grid-cols-2 gap-7">
                    {[
                      {
                        label: "PHONE NUMBER",
                        value: profile.phoneno,
                        icon: Phone,
                      },
                      {
                        label: "FULL NAME",
                        value: profile.name,
                        icon: UserRound,
                      },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div key={item.label} className="flex gap-4">
                          <div className="w-11 h-11 shrink-0 rounded-xl bg-[#a5ff00]/10 text-[#a5ff00] flex items-center justify-center">
                            <Icon size={19} />
                          </div>
                          <div>
                            <p className="text-[10px] tracking-widest text-gray-500 font-bold">
                              {item.label}
                            </p>
                            <p className="mt-2 font-semibold text-sm">
                              {item.value || "Not provided"}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="h-px bg-white/10 my-9" />

                  <h3 className="font-black tracking-widest text-sm mb-6">
                    DELIVERY ADDRESS
                  </h3>

                  <div className="bg-[#080a08] border border-white/10 rounded-xl p-6">
                    <div className="flex gap-4">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-[#a5ff00]/10 text-[#a5ff00] flex items-center justify-center">
                        <MapPin size={20} />
                      </div>

                      <div className="min-w-0">
                        <p className="font-bold text-sm break-words">
                          {profile.address}
                        </p>

                        <p className="text-gray-400 text-sm mt-2">
                          {profile.city}, {profile.state}
                        </p>

                        <p className="text-[#a5ff00] text-xs font-bold tracking-widest mt-3">
                          PIN CODE: {profile.pincode}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-3 text-gray-500 text-xs">
                    <ShieldCheck size={17} className="text-[#a5ff00]" />
                    Your personal information is associated with your account.
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
