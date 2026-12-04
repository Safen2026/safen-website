import { memo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  ClipboardEdit,
  Clock,
  Flame,
  HeartPulse,
  Home,
  MapPin,
  Newspaper,
  Radio,
  Shield,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

const PHONE_TABS = [
  { label: 'Home', Icon: Home, active: true },
  { label: 'Update', Icon: Newspaper, active: false },
  { label: 'Report', Icon: ClipboardEdit, active: false },
  { label: 'Network', Icon: Users, active: false },
  { label: 'Profile', Icon: User, active: false },
] as const;

/**
 * Dual SAFEN app preview phones matching the real app branding & 5-tab layout.
 * Uses custom screenshot images if configured in `siteConfig.media` with automatic fallback.
 */
export const HeroPhoneMockups = memo(function HeroPhoneMockups() {
  const { heroPrimaryScreen, heroSecondaryScreen, brandLogo } = siteConfig.media;
  const [customFailed, setCustomFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  if (heroPrimaryScreen && !customFailed) {
    return (
      <div className="relative mx-auto flex max-w-md items-center justify-center gap-4">
        <img
          src={heroPrimaryScreen}
          alt="SAFEN mobile app Home screen with one-swipe SOS and Safe Check-In"
          width={256}
          height={512}
          decoding="async"
          onError={() => setCustomFailed(true)}
          className="w-60 rounded-[2rem] border-4 border-white/15 shadow-phone transition-transform duration-500 hover:-translate-y-1.5 sm:w-64"
          loading="eager"
        />
        {heroSecondaryScreen && (
          <img
            src={heroSecondaryScreen}
            alt="SAFEN mobile app local safety updates feed"
            width={176}
            height={360}
            decoding="async"
            className="w-40 translate-y-6 rounded-[1.5rem] border-4 border-white/15 shadow-phone transition-transform duration-500 hover:-translate-y-1 sm:w-44"
            loading="eager"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className="relative mx-auto flex w-full max-w-[440px] items-center justify-center pt-2 lg:justify-end"
      role="img"
      aria-label="Preview of the SAFEN mobile app Home screen and live Updates feed"
    >
      {/* Ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-emerald-400/15 blur-3xl"
      />

      {/* Primary Phone: SAFEN Home Screen */}
      <div
        aria-hidden="true"
        className="relative z-10 w-[196px] rounded-[1.85rem] border-[4px] border-[#132C1E] bg-[#F2F4F8] p-2 text-safen-ink shadow-phone transition-transform duration-500 hover:-translate-y-1.5 sm:w-[270px] sm:rounded-[2.2rem] sm:border-[5px] sm:p-2.5"
      >
        {/* Top status notch */}
        <div className="mb-2 flex items-center justify-between px-2 pt-0.5 text-[10px] font-semibold text-slate-600">
          <span>9:41</span>
          <span className="h-3.5 w-16 rounded-full bg-slate-900/90" />
          <span>LTE</span>
        </div>

        {/* App Header with real SAFEN logo */}
        <div className="mb-2.5 flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-slate-200">
              {!logoFailed ? (
                <img
                  src={brandLogo}
                  alt=""
                  width={24}
                  height={24}
                  decoding="async"
                  onError={() => setLogoFailed(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Shield className="h-3.5 w-3.5 text-safen-emerald" />
              )}
            </span>
            <span className="font-display text-xs font-extrabold tracking-tight text-safen-ink">
              SAFEN
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm">
              <Bell className="h-3 w-3" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-safen-sos" />
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-safen-mint text-safen-emerald">
              <User className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* Status pills row */}
        <div className="mb-2.5 grid grid-cols-2 gap-1.5">
          <div className="rounded-xl bg-white p-2 shadow-sm">
            <div className="flex items-center gap-1 text-[9px] font-semibold text-safen-emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-safen-emerald" />
              Protected
            </div>
            <p className="mt-0.5 text-[10px] font-bold text-slate-800">Lagos · Ready</p>
          </div>
          <div className="rounded-xl bg-safen-mintSoft p-2 shadow-sm">
            <div className="flex items-center gap-1 text-[9px] font-semibold text-safen-emerald">
              <ShieldCheck className="h-3 w-3" />
              Network
            </div>
            <p className="mt-0.5 text-[10px] font-bold text-safen-forestDeep">3 Trusted</p>
          </div>
        </div>

        {/* One-Swipe SOS Bar */}
        <div className="mb-2.5 flex items-center gap-2 rounded-2xl bg-safen-sos px-2.5 py-2.5 text-white shadow-md shadow-red-600/25">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-safen-sos">
            SOS
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-bold tracking-tight">Swipe to Trigger SOS</p>
            <p className="text-[8.5px] text-white/90">Alerts contacts &amp; shares live location</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-2.5 rounded-2xl bg-white p-2 shadow-sm">
          <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
            Quick Emergency
          </p>
          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="rounded-xl bg-red-50 py-2">
              <HeartPulse className="mx-auto h-3.5 w-3.5 text-red-600" />
              <span className="mt-1 block text-[9px] font-semibold text-slate-700">Medical</span>
            </div>
            <div className="rounded-xl bg-blue-50 py-2">
              <Shield className="mx-auto h-3.5 w-3.5 text-blue-600" />
              <span className="mt-1 block text-[9px] font-semibold text-slate-700">Security</span>
            </div>
            <div className="rounded-xl bg-orange-50 py-2">
              <Flame className="mx-auto h-3.5 w-3.5 text-orange-600" />
              <span className="mt-1 block text-[9px] font-semibold text-slate-700">Fire</span>
            </div>
          </div>
        </div>

        {/* Safe Check-In & Report rows */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-xl bg-white px-2.5 py-2 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-safen-mintSoft text-safen-emerald">
                <Clock className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[10px] font-bold text-slate-800">Safe Check-In</p>
                <p className="text-[8.5px] text-slate-500">Evening commute timer</p>
              </div>
            </div>
            <span className="rounded-full bg-safen-mint px-2 py-0.5 text-[8.5px] font-bold text-safen-emerald">
              Start
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-white px-2.5 py-2 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <AlertTriangle className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[10px] font-bold text-slate-800">Report an Incident</p>
                <p className="text-[8.5px] text-slate-500">Warn nearby community</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 5-Tab Bar: Home, Update, Report, Network, Profile */}
        <div className="mt-2.5 grid grid-cols-5 items-center rounded-xl bg-white px-1 py-1.5 text-[7.5px] font-medium text-slate-500 shadow-sm">
          {PHONE_TABS.map(({ label, Icon, active }) => (
            <span
              key={label}
              className={`flex flex-col items-center gap-0.5 ${
                active ? 'font-bold text-safen-sos' : ''
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Secondary Phone: Safety Updates Feed */}
      <div
        aria-hidden="true"
        className="relative z-0 -ml-5 mt-8 w-[142px] rounded-[1.5rem] border-[3.5px] border-[#132C1E] bg-[#F2F4F8] p-2 text-safen-ink shadow-phone transition-transform duration-500 hover:-translate-y-1 sm:-ml-6 sm:mt-10 sm:w-[186px] sm:rounded-[1.8rem] sm:border-[4px] sm:p-2.5"
      >
        <div className="mb-2 flex items-center justify-between px-1">
          <p className="font-display text-[10px] font-bold text-safen-ink">Updates &amp; Alerts</p>
          <span className="rounded-full bg-safen-mint px-1.5 py-0.5 text-[8px] font-bold text-safen-emerald">
            Live
          </span>
        </div>

        <div className="space-y-2">
          <div className="rounded-xl bg-white p-2 shadow-sm">
            <div className="flex items-center gap-1 text-[8px] font-semibold text-safen-emerald">
              <MapPin className="h-2.5 w-2.5" />
              Lekki-Epe Expy · 6m ago
            </div>
            <p className="mt-1 text-[9.5px] font-bold leading-snug text-slate-800">
              Slow traffic near Jakande junction
            </p>
            <p className="mt-0.5 text-[8px] leading-tight text-slate-500">
              Use alternative link road if heading towards Ajah.
            </p>
          </div>

          <div className="rounded-xl bg-white p-2 shadow-sm">
            <div className="flex items-center gap-1 text-[8px] font-semibold text-amber-600">
              <Radio className="h-2.5 w-2.5" />
              Ikeja · 18m ago
            </div>
            <p className="mt-1 text-[9.5px] font-bold leading-snug text-slate-800">
              Heavy rain advisory along Obafemi Awolowo Way
            </p>
            <p className="mt-0.5 text-[8px] leading-tight text-slate-500">
              Verified community update · Low visibility.
            </p>
          </div>

          <div className="rounded-xl bg-white p-2 shadow-sm">
            <div className="flex items-center gap-1 text-[8px] font-semibold text-safen-emerald">
              <ShieldCheck className="h-2.5 w-2.5" />
              Wuse II, Abuja · 32m ago
            </div>
            <p className="mt-1 text-[9.5px] font-bold leading-snug text-slate-800">
              Road cleared near Aminu Kano Crescent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});
