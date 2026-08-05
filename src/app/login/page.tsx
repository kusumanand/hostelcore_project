"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  GraduationCap,
  Building2,
  Users,
  ArrowRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/auth-context";
import { DEMO_ACCOUNTS } from "@/lib/auth/demo-accounts";
import { landingRouteForRole } from "@/lib/config/roles";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

 const handleLogin = (e: React.FormEvent) => {
  e.preventDefault();

  const account = DEMO_ACCOUNTS.find(
    (item) =>
      item.email === email &&
      item.password === password
  );

  if (!account) {
    alert("Invalid email or password");
    return;
  }

  login({
    name: account.role,
    email: account.email,
    role: account.roleKey,
  });

  // Parent and Super Admin land on the shared dashboard.
  // Every other role goes straight to their own dedicated portal.
  const isSharedDashboardRole =
    account.roleKey === "parent" || account.roleKey === "super_admin";

  router.push(
    isSharedDashboardRole ? "/dashboard" : landingRouteForRole(account.roleKey)
  );
};

  const fillDemo = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
  };

  return (
   <main className="h-screen overflow-hidden bg-slate-50 lg:flex">     
   {/* Left Branding Section */}
    <section className="hidden lg:flex lg:w-1/2 h-screen flex-col justify-center bg-[#071A3D] text-white px-10 xl:px-12 flex-shrink-0">         
       <h1 className="text-3xl xl:text-4xl font-bold leading-tight">          
          All-in-One
            <br />
            Smart Hostel
            <span className="text-[#D4A017]"> Management Solution</span>
          </h1>

     <p className="mt-4 text-base text-slate-300 leading-7 max-w-lg">         
         Manage every bed, every student, every payment, attendance,
            complaints, visitors, and hostel operations from one secure
            platform.
          </p>

          {/* Stats */}
           <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-5">            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
             <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center">                  <GraduationCap className="w-8 h-8 text-[#D4A017]" />
                </div>
                <h3 className="mt-3 text-3xl font-bold text-[#D4A017]">
                  1500+
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Students
                </p>
              </div>

              <div>
                <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="mt-3 text-3xl font-bold text-blue-400">
                  500+
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Hostels
                </p>
              </div>

              <div>
                <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="mt-3 text-3xl font-bold text-green-400">
                  99%
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Satisfaction
                </p>
              </div>
            </div>
          </div>
      </section>

      {/* Right Login Section */}
      
      <section className=" w-full lg:w-1/2 h-screen overflow-y-auto bg-slate-50 " >
      <div className="min-h-screen flex items-center justify-center px-4 py-8 sm:px-8">
       <div className="w-full max-w-md">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-xl p-6 sm:p-7">
            <h2 className="text-3xl font-bold text-[#071A3D] leading-tight">
              Welcome Back <span className="inline-block">👋</span>
            </h2>

           <p className="mt-2 text-sm text-slate-500 leading-6">            
              Sign in to manage your hostel, students, fees, attendance,
              complaints and communication in one secure platform.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-5">
              {/* Email */}
              <div>
                <label className="text-sm font-semibold text-[#071A3D]">
                  Email
                </label>

                <div className="relative mt-3">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#D4A017] focus:ring-4 focus:ring-[#D4A017]/20 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-[#071A3D]">
                    Password
                  </label>

                 
                </div>

                <div className="relative mt-3">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full h-10 rounded-l border border-slate-200 bg-slate-50 pl-12 pr-12 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#D4A017] focus:ring-4 focus:ring-[#D4A017]/20 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#071A3D]"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                  <div className="mt-2 w-full text-left">
                    <button
                    type="button"
                    className="text-sm font-medium text-[#D4A017] hover:underline">
                     Forgot Password?
                      </button>
                 </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full h-10 rounded-xl bg-[#D9A20B] text-white font-semibold text-lg shadow-lg transition-all duration-300 hover:bg-[#C89208] hover:shadow-xl flex items-center justify-center gap-2">              
                  Log In
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="mt-5 text-center text-sm text-slate-500">
               Don&apos;t have an account?{" "}
                <Link
                 href="/register"
                 className="font-semibold text-[#D4A017] hover:text-[#C89208] hover:underline transition-colors">
                 Sign Up
                </Link>
               </div>
            </form>

            {/* Demo Accounts */}
            <div className="mt-3 space-y-2">
             <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">                <h3 className="text-xl font-bold text-[#071A3D]">
                  Demo accounts
                </h3>

                <p className="mt-1 text-sm text-slate-500 whitespace-nowrap">
                  Select a demo role to auto-fill the login details.
                  </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowDemo(!showDemo)}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-left font-semibold text-[#071A3D] hover:bg-slate-50 transition">
                  <span className="text-lg">
                    Show Demo Accounts
                  </span>

                  <ChevronDown
                    className={`w-6 h-6 transition-transform ${
                      showDemo ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showDemo && (
                  <div className="border-t border-slate-200 p-5 grid gap-2.5 sm:grid-cols-2">
                    {DEMO_ACCOUNTS.map((account) => (
                      <button
                        key={account.role}
                        type="button"
                        onClick={() =>
                          fillDemo(account.email, account.password)
                        }
                        className="h-11 rounded-lg border-2 border-[#D4A017]/40 bg-[#FFF8E6] px-3 flex items-center justify-center hover:border-[#D4A017] hover:bg-[#FFEFBF] hover:shadow-md active:scale-[0.98] transition-all duration-200">
                       <span className="text-[13px] font-bold text-[#071A3D] leading-tight text-center w-full">
                         {account.role}
                       </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>
    </main>
  );
}