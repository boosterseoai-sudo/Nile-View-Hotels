import { useMemo, useState, type FormEvent } from 'react';
import {
  Building2,
  CalendarCheck,
  ConciergeBell,
  FileText,
  History,
  LayoutDashboard,
  ShieldCheck,
  Tag,
  LogOut,
  Info,
} from 'lucide-react';
import type {
  ActivityLogEntry,
  Currency,
  GuestServiceRequest,
  Property,
  PropertyId,
  ReservationEnquiry,
  ReservationStatus,
  SpecialOffer,
  StaffAccount,
  StaffRole,
} from '../types/hospitality.ts';
import { ROLE_LABELS } from '../data/hotelsData.ts';
import { formatMoney } from '../lib/format.ts';

type AdminTab =
  | 'overview'
  | 'properties'
  | 'reservations'
  | 'services'
  | 'offers'
  | 'rbac'
  | 'logs';

interface AdminDashboardProps {
  properties: Property[];
  reservations: ReservationEnquiry[];
  serviceRequests: GuestServiceRequest[];
  offers: SpecialOffer[];
  staffAccounts: StaffAccount[];
  activityLogs: ActivityLogEntry[];
  currency: Currency;
  onExit: () => void;
  onUpdateProperty: (id: PropertyId, patch: Partial<Property>) => void;
  onUpdateRoomRate: (propertyId: PropertyId, roomId: string, rackRateEtb: number, rackRateUsd: number) => void;
  onUpdateReservationStatus: (id: string, status: ReservationStatus) => void;
  onUpdateServiceRequest: (id: string, status: GuestServiceRequest['status'], staffNote?: string) => void;
  onToggleOffer: (id: string) => void;
  onAddOffer: (offer: SpecialOffer) => void;
  onUpdateStaffRole: (id: string, role: StaffRole, assignedPropertyIds: PropertyId[]) => void;
  onInviteStaff: (staff: StaffAccount) => void;
  onLogAction: (actor: StaffAccount, action: string, propertyId?: PropertyId | 'all') => void;
}

export function AdminDashboard({
  properties,
  reservations,
  serviceRequests,
  offers,
  staffAccounts,
  activityLogs,
  currency,
  onExit,
  onUpdateProperty,
  onUpdateRoomRate,
  onUpdateReservationStatus,
  onUpdateServiceRequest,
  onToggleOffer,
  onAddOffer,
  onUpdateStaffRole,
  onInviteStaff,
  onLogAction,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [activeRole, setActiveRole] = useState<StaffRole>('super_admin');
  const [scopeProperty, setScopeProperty] = useState<'all' | PropertyId>('all');
  const [resSearch, setResSearch] = useState('');

  // Invite staff form
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<StaffRole>('front_office');
  const [inviteProp, setInviteProp] = useState<PropertyId>('bahir-dar');

  // New offer form
  const [offerTitle, setOfferTitle] = useState('');
  const [offerCode, setOfferCode] = useState('');
  const [offerDiscount, setOfferDiscount] = useState(10);
  const [offerProp, setOfferProp] = useState<'all' | PropertyId>('all');

  const currentActor = useMemo<StaffAccount>(() => {
    const match = staffAccounts.find((s) => s.role === activeRole);
    return (
      match ?? {
        id: 'preview-actor',
        uid: 'pending-firebase',
        displayName: ROLE_LABELS[activeRole].label,
        email: 'magnifyzion@gmail.com',
        role: activeRole,
        assignedPropertyIds:
          activeRole === 'super_admin'
            ? ['bahir-dar', 'gondar', 'debre-tabor']
            : [scopeProperty === 'all' ? 'bahir-dar' : scopeProperty],
        status: 'active',
        lastActive: 'Active session',
      }
    );
  }, [activeRole, staffAccounts, scopeProperty]);

  const effectiveScope: 'all' | PropertyId =
    activeRole === 'super_admin'
      ? scopeProperty
      : currentActor.assignedPropertyIds[0] ?? 'bahir-dar';

  const visibleProperties = useMemo(
    () => (effectiveScope === 'all' ? properties : properties.filter((p) => p.id === effectiveScope)),
    [properties, effectiveScope]
  );

  const visibleReservations = useMemo(() => {
    const q = resSearch.trim().toLowerCase();
    return reservations.filter((r) => {
      const inScope = effectiveScope === 'all' || r.propertyId === effectiveScope;
      const matches =
        !q ||
        r.guestName.toLowerCase().includes(q) ||
        r.referenceCode.toLowerCase().includes(q) ||
        r.guestEmail.toLowerCase().includes(q);
      return inScope && matches;
    });
  }, [reservations, effectiveScope, resSearch]);

  const visibleServices = useMemo(
    () => (effectiveScope === 'all' ? serviceRequests : serviceRequests.filter((s) => s.propertyId === effectiveScope)),
    [serviceRequests, effectiveScope]
  );

  const visibleOffers = useMemo(
    () =>
      effectiveScope === 'all'
        ? offers
        : offers.filter((o) => o.propertyId === 'all' || o.propertyId === effectiveScope),
    [offers, effectiveScope]
  );

  const canManageProperties = ['super_admin', 'general_manager', 'content_admin'].includes(activeRole);
  const canManageOffers = ['super_admin', 'general_manager', 'sales_marketing'].includes(activeRole);
  const canManageRbac = activeRole === 'super_admin';

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'properties', label: 'Properties', icon: Building2 },
    { id: 'reservations', label: 'Reservations', icon: CalendarCheck },
    { id: 'services', label: 'Guest Services', icon: ConciergeBell },
    { id: 'offers', label: 'Offers & Content', icon: Tag },
    { id: 'rbac', label: 'Staff & Roles', icon: ShieldCheck },
    { id: 'logs', label: 'Activity Log', icon: History },
  ];

  const handleInviteSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;
    const assigned: PropertyId[] =
      inviteRole === 'super_admin' ? ['bahir-dar', 'gondar', 'debre-tabor'] : [inviteProp];
    onInviteStaff({
      id: `stf-${Date.now()}`,
      uid: `pending-${Date.now()}`,
      displayName: inviteName.trim(),
      email: inviteEmail.trim(),
      role: inviteRole,
      assignedPropertyIds: assigned,
      status: 'invited',
      lastActive: 'Invitation pending',
    });
    onLogAction(currentActor, `Invited ${inviteEmail.trim()} as ${ROLE_LABELS[inviteRole].label}`, inviteProp);
    setInviteName('');
    setInviteEmail('');
  };

  const handleOfferSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!offerTitle.trim() || !offerCode.trim()) return;
    const newOffer: SpecialOffer = {
      id: `off-${Date.now()}`,
      propertyId: offerProp,
      code: offerCode.trim().toUpperCase(),
      titleEn: offerTitle.trim(),
      titleAm: offerTitle.trim(),
      subtitleEn: `Direct booking promotion offering ${offerDiscount}% off eligible rack rates.`,
      subtitleAm: `${offerDiscount}% ቀጥተኛ የቦኪንግ ቅናሽ።`,
      discountPercent: Math.max(1, Math.min(50, offerDiscount)),
      validThrough: '2027-06-30',
      termsEn: 'Subject to reservation desk verification.',
      termsAm: 'በሆቴሉ ሪሴፕሽን ሲረጋገጥ።',
      category: 'direct',
      active: true,
    };
    onAddOffer(newOffer);
    onLogAction(currentActor, `Published offer ${newOffer.code} (-${newOffer.discountPercent}%)`, offerProp);
    setOfferTitle('');
    setOfferCode('');
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#252525] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#102A43] text-white shrink-0 flex flex-col">
        <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
          <img
            src="/assets/aistudio/Abstract_Navy_Globe_with_Orange_Sun_250505fb.png"
            alt="ናይል ቪው ሆቴል logo"
            className="h-9 w-9 rounded-full bg-white p-0.5 object-contain shrink-0"
          />
          <div>
            <div className="font-display text-lg font-semibold tracking-tight leading-tight">ናይል ቪው ሆቴል</div>
            <div className="text-[11px] text-[#C5A46D] mt-0.5">Centralized Admin</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white/12 text-white border-l-2 border-[#C5A46D]'
                    : 'text-white/70 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span className="whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-3">
          <label className="block space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-white/50">Active Role View</span>
            <select
              value={activeRole}
              onChange={(e) => setActiveRole(e.target.value as StaffRole)}
              className="w-full bg-[#0B1E30] border border-white/15 text-xs text-white px-2.5 py-2 focus:border-[#C5A46D] focus:outline-none"
            >
              {(Object.keys(ROLE_LABELS) as StaffRole[]).map((role) => (
                <option key={role} value={role}>
                  {ROLE_LABELS[role].label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={onExit}
            className="w-full flex items-center justify-center gap-2 border border-white/20 py-2 text-xs font-medium text-white/85 hover:bg-white/10 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Return to Website
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#102A43]/10 px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[#5F666D]">
              Admin / <span className="text-[#102A43] font-medium capitalize">{activeTab}</span>
            </div>
            <h1 className="font-display text-2xl text-[#102A43] mt-0.5">
              {ROLE_LABELS[activeRole].label}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {activeRole === 'super_admin' ? (
              <select
                value={scopeProperty}
                onChange={(e) => setScopeProperty(e.target.value as 'all' | PropertyId)}
                className="border border-[#102A43]/20 bg-white px-3 py-2 text-xs font-medium text-[#102A43] focus:border-[#C5A46D] focus:outline-none"
              >
                <option value="all">All Properties (Group View)</option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.cityEn} Only
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-xs text-[#5F666D]">
                Scoped to:{' '}
                <strong className="text-[#102A43]">
                  {properties.find((p) => p.id === effectiveScope)?.cityEn}
                </strong>
              </span>
            )}
          </div>
        </header>

        {/* Firebase Setup Notice */}
        <div className="bg-[#EFE6D5]/60 border-b border-[#C5A46D]/30 px-6 lg:px-8 py-2.5 flex items-start gap-2.5 text-xs text-[#102A43]">
          <Info className="h-4 w-4 text-[#A68650] shrink-0 mt-0.5" />
          <span>
            Changes in this dashboard are stored in your active session. Complete the Firebase setup prompt to persist properties, reservations, guest service tickets, and Google Authentication to Firestore.
          </span>
        </div>

        <div className="p-6 lg:p-8 space-y-8 flex-1">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white border border-[#102A43]/10 p-5">
                  <div className="text-xs text-[#5F666D]">Managed Properties</div>
                  <div className="font-mono text-3xl font-semibold text-[#102A43] mt-2 tabular-nums">
                    {visibleProperties.length}
                  </div>
                </div>
                <div className="bg-white border border-[#102A43]/10 p-5">
                  <div className="text-xs text-[#5F666D]">Reservation Enquiries</div>
                  <div className="font-mono text-3xl font-semibold text-[#102A43] mt-2 tabular-nums">
                    {visibleReservations.length}
                  </div>
                </div>
                <div className="bg-white border border-[#102A43]/10 p-5">
                  <div className="text-xs text-[#5F666D]">Open Service Requests</div>
                  <div className="font-mono text-3xl font-semibold text-[#102A43] mt-2 tabular-nums">
                    {visibleServices.filter((s) => s.status !== 'resolved').length}
                  </div>
                </div>
                <div className="bg-white border border-[#102A43]/10 p-5">
                  <div className="text-xs text-[#5F666D]">Active Offers</div>
                  <div className="font-mono text-3xl font-semibold text-[#102A43] mt-2 tabular-nums">
                    {visibleOffers.filter((o) => o.active).length}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-[#102A43]/10 p-6">
                  <h2 className="font-display text-xl text-[#102A43] mb-4">
                    Recent Reservation Enquiries
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-[#5F666D] border-b border-[#102A43]/10">
                          <th className="py-2.5 pr-3 font-medium">Reference</th>
                          <th className="py-2.5 px-2 font-medium">Guest</th>
                          <th className="py-2.5 px-2 font-medium">Property</th>
                          <th className="py-2.5 pl-2 font-medium text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#102A43]/8">
                        {visibleReservations.slice(0, 5).map((r) => (
                          <tr key={r.id}>
                            <td className="py-3 pr-3 font-mono text-xs text-[#102A43] tabular-nums">{r.referenceCode}</td>
                            <td className="py-3 px-2">{r.guestName}</td>
                            <td className="py-3 px-2 text-[#5F666D] capitalize">{r.propertyId.replace('-', ' ')}</td>
                            <td className="py-3 pl-2 text-right text-xs text-[#A68650] font-medium">
                              {r.status.replace('_', ' ')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white border border-[#102A43]/10 p-6 space-y-4">
                  <h2 className="font-display text-xl text-[#102A43]">Integration Status</h2>
                  <ul className="divide-y divide-[#102A43]/8 text-sm">
                    <li className="py-2.5 flex justify-between">
                      <span className="text-[#5F666D]">Gemini AI Concierge</span>
                      <span className="font-medium text-[#102A43]">Server API wired</span>
                    </li>
                    <li className="py-2.5 flex justify-between">
                      <span className="text-[#5F666D]">Firebase Auth & Firestore</span>
                      <span className="text-[#A68650]">Awaiting setup approval</span>
                    </li>
                    <li className="py-2.5 flex justify-between">
                      <span className="text-[#5F666D]">PMS & Channel Manager</span>
                      <span className="text-[#5F666D]">Enquiry mode</span>
                    </li>
                    <li className="py-2.5 flex justify-between">
                      <span className="text-[#5F666D]">Payment Gateway</span>
                      <span className="text-[#5F666D]">Not configured</span>
                    </li>
                  </ul>
                  <p className="text-xs text-[#5F666D] leading-relaxed">
                    Occupancy percentages, verified booking revenue, and web traffic charts remain blank until live PMS, payment, and analytics credentials are connected.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PROPERTIES */}
          {activeTab === 'properties' && (
            <div className="space-y-6">
              {visibleProperties.map((p) => (
                <div key={p.id} className="bg-white border border-[#102A43]/10 p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#102A43]/10 pb-4">
                    <div>
                      <h2 className="font-display text-2xl text-[#102A43]">{p.nameEn}</h2>
                      <p className="text-xs text-[#5F666D] mt-0.5">{p.addressEn} · {p.phone}</p>
                    </div>
                    <select
                      disabled={!canManageProperties}
                      value={p.status}
                      onChange={(e) => {
                        const next = e.target.value as Property['status'];
                        onUpdateProperty(p.id, { status: next });
                        onLogAction(currentActor, `Set ${p.cityEn} status to ${next}`, p.id);
                      }}
                      className="border border-[#102A43]/20 px-3 py-1.5 text-xs font-medium disabled:opacity-50"
                    >
                      <option value="active">Active</option>
                      <option value="coming_soon">Coming Soon</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-[#5F666D] border-b border-[#102A43]/10">
                          <th className="py-2 pr-4 font-medium">Room Category</th>
                          <th className="py-2 px-3 font-medium">Size</th>
                          <th className="py-2 px-3 font-medium text-right">Rack Rate (ETB)</th>
                          <th className="py-2 pl-3 font-medium text-right">Indicative (USD)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#102A43]/8">
                        {p.rooms.map((r) => (
                          <tr key={r.id}>
                            <td className="py-3 pr-4 font-medium text-[#102A43]">{r.nameEn}</td>
                            <td className="py-3 px-3 text-xs text-[#5F666D] font-mono tabular-nums">{r.sizeSqm} m²</td>
                            <td className="py-3 px-3 text-right">
                              <input
                                type="number"
                                disabled={!canManageProperties}
                                value={r.rackRateEtb}
                                onChange={(e) => {
                                  const val = Math.max(0, Number(e.target.value));
                                  onUpdateRoomRate(p.id, r.id, val, Math.round(val / 125));
                                }}
                                onBlur={() =>
                                  onLogAction(currentActor, `Updated rate for ${r.nameEn}`, p.id)
                                }
                                className="w-28 text-right font-mono text-xs border border-[#102A43]/20 px-2 py-1 disabled:bg-[#F8F6F1] tabular-nums"
                              />
                            </td>
                            <td className="py-3 pl-3 text-right font-mono text-xs text-[#5F666D] tabular-nums">
                              ${r.rackRateUsd}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* RESERVATIONS */}
          {activeTab === 'reservations' && (
            <div className="bg-white border border-[#102A43]/10 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-2xl text-[#102A43]">Reservations & Enquiries</h2>
                <input
                  type="text"
                  value={resSearch}
                  onChange={(e) => setResSearch(e.target.value)}
                  placeholder="Search guest, email, or reference..."
                  className="border border-[#102A43]/20 px-3 py-2 text-xs w-64 focus:border-[#C5A46D] focus:outline-none"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-[#5F666D] border-b border-[#102A43]/10">
                      <th className="py-3 pr-3 font-medium">Ref</th>
                      <th className="py-3 px-2 font-medium">Guest</th>
                      <th className="py-3 px-2 font-medium">Property / Room</th>
                      <th className="py-3 px-2 font-medium">Dates</th>
                      <th className="py-3 px-2 font-medium text-right">Quoted</th>
                      <th className="py-3 pl-3 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#102A43]/8">
                    {visibleReservations.map((r) => (
                      <tr key={r.id}>
                        <td className="py-3.5 pr-3 font-mono text-xs text-[#102A43] tabular-nums">
                          {r.referenceCode}
                        </td>
                        <td className="py-3.5 px-2">
                          <div className="font-medium text-[#102A43]">{r.guestName}</div>
                          <div className="text-xs text-[#5F666D]">{r.guestEmail}</div>
                        </td>
                        <td className="py-3.5 px-2">
                          <div className="capitalize text-xs text-[#A68650]">{r.propertyId.replace('-', ' ')}</div>
                          <div className="text-xs text-[#252525]">{r.roomName}</div>
                          {r.vipAirportTransfer && (
                            <div className="text-[11px] text-[#5F666D]">
                              VIP Transfer: {r.vipAirportTransfer === 'toyota_land_cruiser' ? 'Toyota Land Cruiser' : 'Luxury'}
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-2 font-mono text-xs text-[#5F666D] tabular-nums whitespace-nowrap">
                          {r.checkIn} → {r.checkOut}
                        </td>
                        <td className="py-3.5 px-2 text-right font-mono text-xs tabular-nums whitespace-nowrap">
                          {formatMoney(r.quotedTotalEtb, r.quotedTotalUsd, currency)}
                        </td>
                        <td className="py-3.5 pl-3 text-right">
                          <select
                            value={r.status}
                            onChange={(e) => {
                              const next = e.target.value as ReservationStatus;
                              onUpdateReservationStatus(r.id, next);
                              onLogAction(currentActor, `Changed ${r.referenceCode} to ${next}`, r.propertyId);
                            }}
                            className="border border-[#102A43]/20 text-xs px-2 py-1 bg-white"
                          >
                            <option value="pending_pms">Pending PMS</option>
                            <option value="contacted">Contacted</option>
                            <option value="confirmed_pms">Confirmed (PMS)</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* GUEST SERVICES */}
          {activeTab === 'services' && (
            <div className="bg-white border border-[#102A43]/10 p-6 space-y-5">
              <h2 className="font-display text-2xl text-[#102A43]">Guest Service Requests</h2>
              <div className="divide-y divide-[#102A43]/10">
                {visibleServices.map((req) => (
                  <div key={req.id} className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    <div className="lg:col-span-8 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F666D]">
                        <span className="font-mono text-[#102A43] tabular-nums">{req.ticketCode}</span>
                        <span>·</span>
                        <span className="capitalize">{req.propertyId.replace('-', ' ')}</span>
                        <span>·</span>
                        <span className="text-[#A68650] font-medium">{req.department}</span>
                        <span>·</span>
                        <span>Room: {req.roomNumber}</span>
                      </div>
                      <div className="font-medium text-[#102A43] text-sm">{req.guestName}</div>
                      <p className="text-sm text-[#252525]/85">{req.details}</p>
                      {req.staffNote && (
                        <p className="text-xs text-[#5F666D] italic pt-1">Staff note: {req.staffNote}</p>
                      )}
                    </div>
                    <div className="lg:col-span-4 flex lg:justify-end items-center gap-3">
                      <select
                        value={req.status}
                        onChange={(e) => {
                          const next = e.target.value as GuestServiceRequest['status'];
                          onUpdateServiceRequest(req.id, next);
                          onLogAction(currentActor, `Updated ticket ${req.ticketCode} to ${next}`, req.propertyId);
                        }}
                        className="border border-[#102A43]/20 text-xs px-3 py-1.5 bg-white"
                      >
                        <option value="new">New</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OFFERS */}
          {activeTab === 'offers' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-[#102A43]/10 p-6 space-y-4">
                <h2 className="font-display text-2xl text-[#102A43]">Published Offers</h2>
                <div className="divide-y divide-[#102A43]/10">
                  {visibleOffers.map((o) => (
                    <div key={o.id} className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium text-[#102A43] text-sm">{o.titleEn}</div>
                        <div className="text-xs text-[#5F666D] font-mono">
                          {o.code} · -{o.discountPercent}% · {o.propertyId}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!canManageOffers}
                        onClick={() => {
                          onToggleOffer(o.id);
                          onLogAction(currentActor, `Toggled offer ${o.code}`, o.propertyId);
                        }}
                        className={`px-3 py-1.5 text-xs font-medium border cursor-pointer disabled:opacity-40 ${
                          o.active
                            ? 'border-[#102A43] text-[#102A43]'
                            : 'border-[#102A43]/20 text-[#5F666D]'
                        }`}
                      >
                        {o.active ? 'Active' : 'Paused'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-[#102A43]/10 p-6 h-fit">
                <h3 className="font-display text-xl text-[#102A43] mb-4">Publish Offer</h3>
                <form onSubmit={handleOfferSubmit} className="space-y-3.5">
                  <input
                    type="text"
                    required
                    disabled={!canManageOffers}
                    value={offerTitle}
                    onChange={(e) => setOfferTitle(e.target.value)}
                    placeholder="Offer title"
                    className="w-full border border-[#102A43]/20 px-3 py-2 text-sm disabled:bg-[#F8F6F1]"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      disabled={!canManageOffers}
                      value={offerCode}
                      onChange={(e) => setOfferCode(e.target.value)}
                      placeholder="CODE"
                      className="w-full border border-[#102A43]/20 px-3 py-2 text-sm uppercase disabled:bg-[#F8F6F1]"
                    />
                    <input
                      type="number"
                      min={1}
                      max={50}
                      disabled={!canManageOffers}
                      value={offerDiscount}
                      onChange={(e) => setOfferDiscount(Number(e.target.value))}
                      className="w-full border border-[#102A43]/20 px-3 py-2 text-sm tabular-nums disabled:bg-[#F8F6F1]"
                    />
                  </div>
                  <select
                    disabled={!canManageOffers}
                    value={offerProp}
                    onChange={(e) => setOfferProp(e.target.value as 'all' | PropertyId)}
                    className="w-full border border-[#102A43]/20 px-3 py-2 text-sm bg-white disabled:bg-[#F8F6F1]"
                  >
                    <option value="all">All Properties</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.id}>{p.cityEn}</option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={!canManageOffers}
                    className="w-full bg-[#102A43] text-white py-2.5 text-xs font-semibold hover:bg-[#1E3E5C] disabled:opacity-40 cursor-pointer"
                  >
                    {canManageOffers ? 'Publish Offer' : 'Requires Marketing or Admin Role'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* STAFF & ROLES (RBAC) */}
          {activeTab === 'rbac' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 bg-white border border-[#102A43]/10 p-6 space-y-4">
                  <h2 className="font-display text-2xl text-[#102A43]">Staff Accounts & Permissions</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs text-[#5F666D] border-b border-[#102A43]/10">
                          <th className="py-2.5 pr-3 font-medium">Name / Email</th>
                          <th className="py-2.5 px-2 font-medium">Role</th>
                          <th className="py-2.5 px-2 font-medium">Property Scope</th>
                          <th className="py-2.5 pl-2 font-medium text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#102A43]/8">
                        {staffAccounts.map((s) => (
                          <tr key={s.id}>
                            <td className="py-3 pr-3">
                              <div className="font-medium text-[#102A43]">{s.displayName}</div>
                              <div className="text-xs text-[#5F666D]">{s.email}</div>
                            </td>
                            <td className="py-3 px-2">
                              <select
                                disabled={!canManageRbac}
                                value={s.role}
                                onChange={(e) => {
                                  const nextRole = e.target.value as StaffRole;
                                  const assigned: PropertyId[] =
                                    nextRole === 'super_admin'
                                      ? ['bahir-dar', 'gondar', 'debre-tabor']
                                      : [s.assignedPropertyIds[0] ?? 'bahir-dar'];
                                  onUpdateStaffRole(s.id, nextRole, assigned);
                                  onLogAction(currentActor, `Updated role for ${s.email} to ${nextRole}`, 'all');
                                }}
                                className="border border-[#102A43]/20 text-xs px-2 py-1 bg-white disabled:bg-[#F8F6F1]"
                              >
                                {(Object.keys(ROLE_LABELS) as StaffRole[]).map((role) => (
                                  <option key={role} value={role}>
                                    {ROLE_LABELS[role].label}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3 px-2 text-xs text-[#5F666D] capitalize">
                              {s.assignedPropertyIds.length === 3
                                ? 'All 3 properties'
                                : s.assignedPropertyIds.join(', ').replace('-', ' ')}
                            </td>
                            <td className="py-3 pl-2 text-right text-xs text-[#5F666D] capitalize">
                              {s.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white border border-[#102A43]/10 p-6 h-fit">
                  <h3 className="font-display text-xl text-[#102A43] mb-4">Invite Staff Member</h3>
                  <form onSubmit={handleInviteSubmit} className="space-y-3.5">
                    <input
                      type="text"
                      required
                      disabled={!canManageRbac}
                      value={inviteName}
                      onChange={(e) => setInviteName(e.target.value)}
                      placeholder="Full name"
                      className="w-full border border-[#102A43]/20 px-3 py-2 text-sm disabled:bg-[#F8F6F1]"
                    />
                    <input
                      type="email"
                      required
                      disabled={!canManageRbac}
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      placeholder="staff@nileviewhotels.com"
                      className="w-full border border-[#102A43]/20 px-3 py-2 text-sm disabled:bg-[#F8F6F1]"
                    />
                    <select
                      disabled={!canManageRbac}
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value as StaffRole)}
                      className="w-full border border-[#102A43]/20 px-3 py-2 text-sm bg-white disabled:bg-[#F8F6F1]"
                    >
                      {(Object.keys(ROLE_LABELS) as StaffRole[]).map((role) => (
                        <option key={role} value={role}>
                          {ROLE_LABELS[role].label}
                        </option>
                      ))}
                    </select>
                    {inviteRole !== 'super_admin' && (
                      <select
                        disabled={!canManageRbac}
                        value={inviteProp}
                        onChange={(e) => setInviteProp(e.target.value as PropertyId)}
                        className="w-full border border-[#102A43]/20 px-3 py-2 text-sm bg-white disabled:bg-[#F8F6F1]"
                      >
                        {properties.map((p) => (
                          <option key={p.id} value={p.id}>
                            Assign: {p.cityEn}
                          </option>
                        ))}
                      </select>
                    )}
                    <button
                      type="submit"
                      disabled={!canManageRbac}
                      className="w-full bg-[#102A43] text-white py-2.5 text-xs font-semibold hover:bg-[#1E3E5C] disabled:opacity-40 cursor-pointer"
                    >
                      {canManageRbac ? 'Add Staff Member' : 'Super Admin Only'}
                    </button>
                  </form>
                </div>
              </div>

              <div className="bg-white border border-[#102A43]/10 p-6">
                <h3 className="font-display text-xl text-[#102A43] mb-4 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#C5A46D]" />
                  Role Permission Matrix
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(Object.keys(ROLE_LABELS) as StaffRole[]).map((role) => (
                    <div key={role} className="border-t border-[#102A43]/12 pt-4 space-y-2">
                      <div className="font-semibold text-sm text-[#102A43]">{ROLE_LABELS[role].label}</div>
                      <div className="text-xs text-[#A68650]">{ROLE_LABELS[role].scope}</div>
                      <ul className="text-xs text-[#5F666D] space-y-1 pt-1">
                        {ROLE_LABELS[role].permissions.map((perm) => (
                          <li key={perm}>{perm}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ACTIVITY LOG */}
          {activeTab === 'logs' && (
            <div className="bg-white border border-[#102A43]/10 p-6 space-y-4">
              <h2 className="font-display text-2xl text-[#102A43]">Administrative Activity Log</h2>
              <div className="divide-y divide-[#102A43]/10">
                {activityLogs.map((log) => (
                  <div key={log.id} className="py-3.5 flex flex-wrap items-baseline justify-between gap-4 text-sm">
                    <div>
                      <span className="font-medium text-[#102A43]">{log.action}</span>
                      <div className="text-xs text-[#5F666D] mt-0.5">
                        {log.actorName} ({log.actorEmail}) · {log.propertyId}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#5F666D] tabular-nums">{log.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
