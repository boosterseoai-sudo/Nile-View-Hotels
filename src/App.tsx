import { Suspense, lazy, useState } from 'react';
import {
  INITIAL_ACTIVITY_LOGS,
  INITIAL_OFFERS,
  INITIAL_PROPERTIES,
  INITIAL_RESERVATIONS,
  INITIAL_SERVICE_REQUESTS,
  INITIAL_STAFF_ACCOUNTS,
} from './data/hotelsData.ts';
import type {
  ActivityLogEntry,
  AppView,
  Currency,
  GuestServiceRequest,
  Language,
  Property,
  PropertyId,
  ReservationEnquiry,
  ReservationStatus,
  SpecialOffer,
  StaffAccount,
  StaffRole,
} from './types/hospitality.ts';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './components/HomePage.tsx';
import { RightSideFlipDock } from './components/RightSideFlipDock.tsx';
import type { BookingPrefill } from './components/BookingModal.tsx';

const PropertyPage = lazy(() =>
  import('./components/PropertyPage.tsx').then((m) => ({ default: m.PropertyPage }))
);
const BookingModal = lazy(() =>
  import('./components/BookingModal.tsx').then((m) => ({ default: m.BookingModal }))
);
const AIConcierge = lazy(() =>
  import('./components/AIConcierge.tsx').then((m) => ({ default: m.AIConcierge }))
);
const GuestServicesPage = lazy(() =>
  import('./components/GuestServicesPage.tsx').then((m) => ({ default: m.GuestServicesPage }))
);
const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard.tsx').then((m) => ({ default: m.AdminDashboard }))
);
const RoomsCollectionView = lazy(() =>
  import('./components/ContentViews.tsx').then((m) => ({ default: m.RoomsCollectionView }))
);
const DiningView = lazy(() =>
  import('./components/ContentViews.tsx').then((m) => ({ default: m.DiningView }))
);
const ExperiencesView = lazy(() =>
  import('./components/ContentViews.tsx').then((m) => ({ default: m.ExperiencesView }))
);
const MeetingsView = lazy(() =>
  import('./components/ContentViews.tsx').then((m) => ({ default: m.MeetingsView }))
);
const OffersView = lazy(() =>
  import('./components/ContentViews.tsx').then((m) => ({ default: m.OffersView }))
);
const AboutView = lazy(() =>
  import('./components/ContentViews.tsx').then((m) => ({ default: m.AboutView }))
);
const ContactView = lazy(() =>
  import('./components/ContentViews.tsx').then((m) => ({ default: m.ContactView }))
);

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [currency, setCurrency] = useState<Currency>('ETB');
  const [activeView, setActiveView] = useState<AppView>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<PropertyId>('bahir-dar');

  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [offers, setOffers] = useState<SpecialOffer[]>(INITIAL_OFFERS);
  const [reservations, setReservations] = useState<ReservationEnquiry[]>(INITIAL_RESERVATIONS);
  const [serviceRequests, setServiceRequests] = useState<GuestServiceRequest[]>(INITIAL_SERVICE_REQUESTS);
  const [staffAccounts, setStaffAccounts] = useState<StaffAccount[]>(INITIAL_STAFF_ACCOUNTS);
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>(INITIAL_ACTIVITY_LOGS);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined);

  const handleNavigate = (view: AppView, propertyId?: PropertyId) => {
    if (propertyId) setSelectedPropertyId(propertyId);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBooking = (prefill?: BookingPrefill) => {
    setBookingPrefill(prefill);
    setBookingOpen(true);
  };

  const handleSubmitEnquiry = (enquiry: ReservationEnquiry) => {
    setReservations((prev) => [enquiry, ...prev]);
    setActivityLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        actorName: enquiry.guestName,
        actorEmail: enquiry.guestEmail,
        actorRole: 'reservation_manager',
        action: `Submitted direct reservation enquiry ${enquiry.referenceCode}`,
        propertyId: enquiry.propertyId,
        timestamp: enquiry.createdAt,
      },
      ...prev,
    ]);
  };

  const handleSubmitServiceRequest = (req: GuestServiceRequest) => {
    setServiceRequests((prev) => [req, ...prev]);
    setActivityLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        actorName: req.guestName,
        actorEmail: req.guestEmail || 'guest-portal',
        actorRole: 'front_office',
        action: `Routed service ticket ${req.ticketCode} to ${req.department}`,
        propertyId: req.propertyId,
        timestamp: req.createdAt,
      },
      ...prev,
    ]);
  };

  const handleUpdateProperty = (id: PropertyId, patch: Partial<Property>) => {
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const handleUpdateRoomRate = (
    propertyId: PropertyId,
    roomId: string,
    rackRateEtb: number,
    rackRateUsd: number
  ) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId
          ? {
              ...p,
              rooms: p.rooms.map((r) =>
                r.id === roomId ? { ...r, rackRateEtb, rackRateUsd } : r
              ),
            }
          : p
      )
    );
  };

  const handleUpdateReservationStatus = (id: string, status: ReservationStatus) => {
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const handleUpdateServiceRequest = (
    id: string,
    status: GuestServiceRequest['status'],
    staffNote?: string
  ) => {
    setServiceRequests((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status, ...(staffNote ? { staffNote } : {}) } : s))
    );
  };

  const handleToggleOffer = (id: string) => {
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, active: !o.active } : o)));
  };

  const handleAddOffer = (offer: SpecialOffer) => {
    setOffers((prev) => [offer, ...prev]);
  };

  const handleUpdateStaffRole = (id: string, role: StaffRole, assignedPropertyIds: PropertyId[]) => {
    setStaffAccounts((prev) =>
      prev.map((s) => (s.id === id ? { ...s, role, assignedPropertyIds } : s))
    );
  };

  const handleInviteStaff = (staff: StaffAccount) => {
    setStaffAccounts((prev) => [...prev, staff]);
  };

  const handleLogAction = (
    actor: StaffAccount,
    action: string,
    propertyId: PropertyId | 'all' = 'all'
  ) => {
    setActivityLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        actorName: actor.displayName,
        actorEmail: actor.email,
        actorRole: actor.role,
        action,
        propertyId,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      },
      ...prev,
    ]);
  };

  const selectedProperty =
    properties.find((p) => p.id === selectedPropertyId) ?? properties[0];

  const langClass = language === 'am' ? 'lang-am' : language === 'ti' ? 'lang-ti' : '';

  if (activeView === 'admin') {
    return (
      <div className={langClass}>
        <Suspense fallback={<div className="min-h-screen bg-[#F8F6F1] flex items-center justify-center text-sm text-[#102A43]">Loading dashboard...</div>}>
          <AdminDashboard
            properties={properties}
            reservations={reservations}
            serviceRequests={serviceRequests}
            offers={offers}
            staffAccounts={staffAccounts}
            activityLogs={activityLogs}
            currency={currency}
            onExit={() => handleNavigate('home')}
            onUpdateProperty={handleUpdateProperty}
            onUpdateRoomRate={handleUpdateRoomRate}
            onUpdateReservationStatus={handleUpdateReservationStatus}
            onUpdateServiceRequest={handleUpdateServiceRequest}
            onToggleOffer={handleToggleOffer}
            onAddOffer={handleAddOffer}
            onUpdateStaffRole={handleUpdateStaffRole}
            onInviteStaff={handleInviteStaff}
            onLogAction={handleLogAction}
          />
        </Suspense>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col bg-[#F8F6F1] text-[#252525] ${langClass}`}>
      <Header
        activeView={activeView}
        language={language}
        onNavigate={handleNavigate}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomePage
            properties={properties}
            offers={offers}
            language={language}
            currency={currency}
            onCurrencyChange={setCurrency}
            onExploreProperty={(id) => handleNavigate('property', id)}
            onOpenBooking={handleOpenBooking}
            onNavigate={handleNavigate}
          />
        )}

        {activeView !== 'home' && (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#F8F6F1] flex items-center justify-center text-sm text-[#102A43]">Loading...</div>}>
            {activeView === 'property' && (
              <PropertyPage
                property={selectedProperty}
                offers={offers}
                language={language}
                currency={currency}
                onBack={() => handleNavigate('home')}
                onOpenBooking={handleOpenBooking}
                onCustomizeMeeting={(id) => handleNavigate('meetings', id)}
              />
            )}

            {activeView === 'rooms' && (
              <RoomsCollectionView
                properties={properties}
                language={language}
                currency={currency}
                onCurrencyChange={setCurrency}
                onOpenBooking={handleOpenBooking}
              />
            )}

            {activeView === 'dining' && <DiningView properties={properties} language={language} />}

            {activeView === 'experiences' && (
              <ExperiencesView
                properties={properties}
                language={language}
                onSubmitSpaRequest={handleSubmitServiceRequest}
              />
            )}

            {activeView === 'meetings' && (
              <MeetingsView
                properties={properties}
                language={language}
                currency={currency}
                initialPropertyId={selectedPropertyId}
                onCurrencyChange={setCurrency}
                onSubmitMeetingRequest={handleSubmitServiceRequest}
                onOpenBooking={handleOpenBooking}
              />
            )}

            {activeView === 'offers' && (
              <OffersView offers={offers} language={language} onOpenBooking={handleOpenBooking} />
            )}

            {activeView === 'services' && (
              <GuestServicesPage
                properties={properties}
                language={language}
                onSubmitRequest={handleSubmitServiceRequest}
              />
            )}

            {activeView === 'about' && <AboutView language={language} />}

            {activeView === 'contact' && <ContactView properties={properties} language={language} />}
          </Suspense>
        )}
      </main>

      <Footer
        properties={properties}
        language={language}
        currency={currency}
        onCurrencyChange={setCurrency}
        onNavigate={handleNavigate}
        onOpenBooking={(propertyId) => handleOpenBooking(propertyId ? { propertyId } : undefined)}
      />

      {bookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={bookingOpen}
            properties={properties}
            offers={offers}
            language={language}
            currency={currency}
            prefill={bookingPrefill}
            onClose={() => setBookingOpen(false)}
            onSubmitEnquiry={handleSubmitEnquiry}
          />
        </Suspense>
      )}

      <RightSideFlipDock
        properties={properties}
        language={language}
        onOpenBooking={handleOpenBooking}
      />

      <Suspense fallback={null}>
        <AIConcierge language={language} />
      </Suspense>
    </div>
  );
}
