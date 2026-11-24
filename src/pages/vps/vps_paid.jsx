import React, { useState, useEffect } from 'react';

import { 
  Server,  Search, 
  ChevronRight, Calendar, Plus
} from 'lucide-react';
import {   Monitor, MapPin,  ArrowRight } from 'lucide-react';
import { useVpsInstances } from '../../hooks/useVps';
import { useSubscription } from '../../hooks/useBilling';
import SkeletonList from '../../components/ui/skeletons/SkeletonList';

import Button from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const VPSDashboard = () => {

  const { data: instances, isLoading: loadingInstances } = useVpsInstances();
  const { data: subscriptions, isLoading: loadingSubs } = useSubscription();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  // Protect route: Redirect if no active VPS subscription
  useEffect(() => {
    if (!loadingSubs && subscriptions) {
      const subs = Array.isArray(subscriptions) ? subscriptions : [];
      const hasVps = subs.some(s => s.type === 'vps' && s.status === 'Active');
      if (!hasVps) {
        navigate('/vps', { replace: true });
      }
    }
  }, [subscriptions, loadingSubs, navigate]);

  const isLoading = loadingInstances || loadingSubs;

const OSIcon = ({ os }) => {
  const name = os?.toLowerCase() || "";

  const getIcon = () => {
    const iconStyle = {
      width: 36,
      height: 36,
      viewBox: "0 0 64 64",
      fill: "none",
    };

    if (name.includes("ubuntu")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <circle cx="32" cy="32" r="27" fill="#E95420" />
            <circle cx="32" cy="32" r="11" stroke="white" strokeWidth="4" />
            <circle cx="32" cy="9" r="5" fill="white" />
            <circle cx="12" cy="43" r="5" fill="white" />
            <circle cx="52" cy="43" r="5" fill="white" />
            <path
              d="M32 15v6M17 40l6-3M47 40l-6-3"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="32" cy="32" r="3" fill="white" />
          </svg>
        ),
        color: "#E95420",
        bg: "#FEF0EB",
      };
    }

    if (name.includes("debian")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <circle cx="32" cy="32" r="27" fill="#A80030" />
            <path
              d="M40 18c-5-5-15-3-20 4-6 8-3 21 5 25 7 4 17-1 17-10 0-6-6-9-11-6-4 2-4 8 0 9"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M39 17c-2-3-6-4-9-3"
              stroke="#FFB3C7"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ),
        color: "#A80030",
        bg: "#FCEEF2",
      };
    }

    if (name.includes("centos")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <path d="M32 5 57 32 32 59 7 32 32 5Z" fill="#932279" />
            <path d="M32 5v54M7 32h50" stroke="white" strokeWidth="2" />
            <path d="m19 19 26 26M45 19 19 45" stroke="white" strokeWidth="2" />
            <path
              d="M25 25h14v14H25z"
              fill="#932279"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d="M25 25 19 19M39 25l6-6M25 39l-6 6M39 39l6 6"
              stroke="white"
              strokeWidth="3"
            />
          </svg>
        ),
        color: "#932279",
        bg: "#F5EEF8",
      };
    }

    if (name.includes("rocky")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <path d="M32 5 57 19v26L32 59 7 45V19L32 5Z" fill="#10B981" />
            <path d="M32 14 49 23v18L32 50 15 41V23l17-9Z" fill="#064E3B" />
            <path
              d="M21 33h22M32 22v22M24 25l16 16M40 25 24 41"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="32"
              cy="33"
              r="5"
              fill="#10B981"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        ),
        color: "#10B981",
        bg: "#ECFDF5",
      };
    }

    if (name.includes("alma")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <circle cx="32" cy="32" r="27" fill="#FF6600" />
            <path d="M32 13 48 42H16L32 13Z" fill="white" />
            <path d="M32 24 42 42H22L32 24Z" fill="#FF6600" />
            <path d="M32 32 36 39H28L32 32Z" fill="white" />
            <path
              d="M14 47h36"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        ),
        color: "#FF6600",
        bg: "#FFF3EB",
      };
    }

    if (name.includes("fedora")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <circle cx="32" cy="32" r="27" fill="#294172" />
            <path
              d="M40 19H30c-8 0-13 5-13 13v13h9V32c0-3 2-5 5-5h9v-8Z"
              fill="white"
            />
            <path d="M40 29h-9c-3 0-5 2-5 5s2 5 5 5h9v-8Z" fill="#294172" />
            <path
              d="M40 39H30c-8 0-13-5-13-13"
              stroke="#8CB4FF"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        ),
        color: "#294172",
        bg: "#EEF1F8",
      };
    }

    if (name.includes("arch")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <path
              d="M32 5c-5 12-10 24-18 43 5-4 10-6 15-5-2-4-3-7-3-11 3 5 6 10 8 16 4-2 8-3 16-2C43 31 37 16 32 5Z"
              fill="#1793D1"
            />
            <path
              d="M32 36c-2 3-4 6-6 9 5-2 9-2 14 0-3-3-5-6-8-9Z"
              fill="#FFFFFF"
            />
          </svg>
        ),
        color: "#1793D1",
        bg: "#EBF6FC",
      };
    }

    if (name.includes("alpine")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <path d="M32 5 59 53H5L32 5Z" fill="#0D597F" />
            <path d="m32 18 19 32H13l19-32Z" fill="#FFFFFF" />
            <path d="m32 29 12 19H20l12-19Z" fill="#0D597F" />
            <path d="M32 5v14" stroke="#0D597F" strokeWidth="3" />
          </svg>
        ),
        color: "#0D597F",
        bg: "#E9F2F7",
      };
    }

    if (name.includes("opensuse") || name.includes("suse")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <path
              d="M32 5c15 0 27 12 27 27S47 59 32 59 5 47 5 32 17 5 32 5Z"
              fill="#73BA25"
            />
            <path
              d="M37 17c-9 0-17 6-17 15 0 8 6 14 14 14 7 0 12-5 12-11 0-5-4-9-9-9-4 0-7 3-7 7 0 3 2 5 5 5"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="16" cy="17" r="5" fill="white" />
            <circle cx="16" cy="17" r="2" fill="#73BA25" />
          </svg>
        ),
        color: "#73BA25",
        bg: "#F2FAEB",
      };
    }

    if (name.includes("windows")) {
      return {
        Icon: (
          <svg {...iconStyle}>
            <path d="M5 13 28 10v20H5V13Z" fill="#F25022" />
            <path d="M31 9.5 59 5v25H31V9.5Z" fill="#7FBA00" />
            <path d="M5 33h23v21L5 51V33Z" fill="#00A4EF" />
            <path d="M31 33h28v26l-28-4.5V33Z" fill="#FFB900" />
          </svg>
        ),
        color: "#0078D4",
        bg: "#EBF4FD",
      };
    }

    return null;
  };

  const match = getIcon();

  if (!match) {
    return (
      <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-100">
        <Monitor size={20} className="text-slate-400" />
      </div>
    );
  }

  const { Icon, color, bg } = match;

  return (
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
      style={{ backgroundColor: bg }}
    >
      {Icon}
    </div>
  );
};
  
    const filteredInstances = instances?.filter(inst => 
    inst.hostname?.toLowerCase().includes(search.toLowerCase()) ||
    inst.ip?.includes(search)
  );





  if (isLoading) {
      return (
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <h1 className="text-2xl font-bold">Infrastructure</h1>
              <p className="text-sm text-textMuted">Real-time status of your virtual fleet.</p>
            </div>
          </div>
          <SkeletonList rows={5} />
        </div>
      );
    }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 md:p-12 lg:p-20 font-sans text-slate-800">
      
      {/* Header Section */}
      <div className="max-w-6xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Infrastructure</h1>
          <p className="text-slate-500 font-medium mt-1 text-sm">Real-time status of your virtual fleet.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted" size={16} />
            <input
              type="text"
              placeholder="Search instances..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-bgLighter border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 w-64 focus:outline-none focus:border-primary transition-all"
            />
          </div>
          

          <button
          onClick={() => navigate('/vps')}
           className="flex cursor-pointer items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95">
            <Plus size={18} /> New Server
          </button>
        </div>
      </div>

      {/* Vertical Cards Container */}

 {filteredInstances?.length === 0 ? (
          <div className="bg-bgLighter border border-dashed border-border rounded-2xl p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
              <Server size={32} />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold">No instances found</h3>
              <p className="text-textMuted">Deploy your first VPS in minutes.</p>
            </div>
            <Button variant="primary" onClick={() => navigate('/vps')}>Deploy Now</Button>
          </div>
        ) : (
          filteredInstances?.map((instance) => {
            const isExpiringSoon = instance.expiresAt && (new Date(instance.expiresAt) - new Date()) < 30 * 24 * 60 * 60 * 1000;

            return (
              <>
               {instance?.status === "pending" ? "":(
              <div 
                key={instance.id} 
                className="bg-bgLighter border mb-5 border-gray-300 rounded-2xl p-5 hover:border-primary/60 transition-all group flex flex-col md:flex-row md:items-center gap-6"
              >
                <div className="flex items-center gap-4 flex-1">
                  <OSIcon os={instance.os} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold truncate max-w-[200px]">{instance.hostname}</h3>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        {instance.ip}
                      </div>
                    </div>
                    <div className="text-xs text-textMuted mt-0.5 flex items-center gap-3">
                      <span className="font-semibold text-text">{instance.planId?.name || 'Standard Plan'}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {instance.location}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:flex items-center gap-8 md:gap-12">
                  <div className="space-y-1">
                    <div className="text-[10px] text-textMuted font-bold uppercase tracking-wider">CPU Load</div>
                    <div className="font-bold text-gray-700">{instance.cpuLoad || 0}%</div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="text-[10px] text-textMuted font-bold uppercase tracking-wider">Expiry Date</div>
                    <div className={`font-bold  flex items-center gap-1.5 ${isExpiringSoon ? 'text-red-500' : 'text-gray-700'}`}>
                      <Calendar size={14} />
                      {instance.expiresAt ? new Date(instance.expiresAt).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                </div>

                 <button 
                onClick={() => navigate(`/vps/paid/${instance.id}`)}
                className="flex-grow lg:flex-none border cursor-pointer border-blue-300 px-4 py-3 bg-blue-50 text-blue-700 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue-800 hover:text-white transition-all duration-300"
               >
                 Dashboard <ChevronRight size={16} />
               </button>
              </div>
              )}
              </>
            );
            })
        )}
     
    </div>
  );
};

export default VPSDashboard;