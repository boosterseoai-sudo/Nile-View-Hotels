export type Language = 'en' | 'am' | 'om' | 'ti';
export type Currency = 'ETB' | 'USD';

export type PropertyId = 'bahir-dar' | 'gondar' | 'debre-tabor';
export type RoomType = 'single' | 'king' | 'twin' | 'queen' | 'suite';
export type VipTransferVehicle = 'luxury' | 'toyota_land_cruiser';

export type StaffRole =
  | 'super_admin'
  | 'general_manager'
  | 'reservation_manager'
  | 'sales_marketing'
  | 'front_office'
  | 'content_admin';

export type ReservationStatus =
  | 'pending_pms'
  | 'contacted'
  | 'confirmed_pms'
  | 'cancelled';

export type PaymentStatus =
  | 'unpaid_enquiry'
  | 'pending_gateway'
  | 'paid_verified'
  | 'refunded';

export type ServiceCategory =
  | 'digital_checkin'
  | 'airport_transfer'
  | 'room_service'
  | 'laundry'
  | 'dining'
  | 'general'
  | 'complaint';

export type Department =
  | 'Front Office'
  | 'Concierge'
  | 'Food & Beverage'
  | 'Housekeeping'
  | 'Management';

export interface RoomCategory {
  id: string;
  propertyId: PropertyId;
  roomType?: RoomType;
  nameEn: string;
  nameAm: string;
  descriptionEn: string;
  descriptionAm: string;
  sizeSqm: number;
  maxAdults: number;
  maxChildren: number;
  bedTypeEn: string;
  bedTypeAm: string;
  rackRateEtb: number;
  rackRateUsd: number;
  image: string;
  images?: string[];
  amenitiesEn: string[];
  amenitiesAm: string[];
}

export interface RatePlan {
  id: string;
  nameEn: string;
  nameAm: string;
  descriptionEn: string;
  descriptionAm: string;
  multiplier: number;
  cancellationEn: string;
  cancellationAm: string;
}

export interface DiningVenue {
  nameEn: string;
  nameAm: string;
  cuisineEn: string;
  cuisineAm: string;
  hours: string;
  descriptionEn: string;
  descriptionAm: string;
}

export interface MeetingSpace {
  nameEn: string;
  nameAm: string;
  capacityTheater: number;
  capacityBoardroom: number;
  areaSqm: number;
}

export interface Property {
  id: PropertyId;
  slug: string;
  nameEn: string;
  nameAm: string;
  cityEn: string;
  cityAm: string;
  regionEn: string;
  regionAm: string;
  taglineEn: string;
  taglineAm: string;
  descriptionEn: string;
  descriptionAm: string;
  image: string;
  gallery: string[];
  phone: string;
  whatsapp?: string;
  email: string;
  addressEn: string;
  addressAm: string;
  coordinates: { lat: number; lng: number };
  checkInTime: string;
  checkOutTime: string;
  baseCurrency: Currency;
  status: 'active' | 'coming_soon' | 'maintenance' | 'draft';
  airportTransferAvailable: boolean;
  cityShuttleAvailable: boolean;
  facilitiesEn: string[];
  facilitiesAm: string[];
  nearbyAttractionsEn: string[];
  nearbyAttractionsAm: string[];
  dining: DiningVenue[];
  meetingSpaces: MeetingSpace[];
  rooms: RoomCategory[];
}

export interface SpecialOffer {
  id: string;
  propertyId: PropertyId | 'all';
  code: string;
  titleEn: string;
  titleAm: string;
  subtitleEn: string;
  subtitleAm: string;
  discountPercent: number;
  validThrough: string;
  termsEn: string;
  termsAm: string;
  category: 'direct' | 'long_stay' | 'weekend' | 'corporate' | 'seasonal';
  active: boolean;
}

export interface ReservationEnquiry {
  id: string;
  referenceCode: string;
  propertyId: PropertyId;
  roomId: string;
  roomName: string;
  ratePlanId: string;
  ratePlanName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  roomsCount: number;
  promoCode?: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  vipAirportTransfer?: VipTransferVehicle;
  specialRequests?: string;
  displayCurrency: Currency;
  quotedTotalEtb: number;
  quotedTotalUsd: number;
  status: ReservationStatus;
  paymentStatus: PaymentStatus;
  source: 'Direct Website' | 'Corporate Desk' | 'AI Concierge';
  createdAt: string;
}

export interface GuestServiceRequest {
  id: string;
  ticketCode: string;
  propertyId: PropertyId;
  category: ServiceCategory;
  department: Department;
  guestName: string;
  guestEmail?: string;
  roomNumber: string;
  details: string;
  status: 'new' | 'in_progress' | 'resolved';
  staffNote?: string;
  createdAt: string;
}

export interface StaffAccount {
  id: string;
  uid: string;
  displayName: string;
  email: string;
  role: StaffRole;
  assignedPropertyIds: PropertyId[];
  status: 'active' | 'invited' | 'suspended';
  lastActive: string;
}

export interface ActivityLogEntry {
  id: string;
  actorName: string;
  actorEmail: string;
  actorRole: StaffRole;
  action: string;
  propertyId: PropertyId | 'all';
  timestamp: string;
}

export type AppView =
  | 'home'
  | 'property'
  | 'rooms'
  | 'dining'
  | 'experiences'
  | 'meetings'
  | 'offers'
  | 'services'
  | 'about'
  | 'contact'
  | 'admin';
