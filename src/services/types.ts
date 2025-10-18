// ---------- Base ----------
export interface AdministrativeArea {
  country_id?: string | null;
  country?: string | null;
  province_id?: string | null;
  province?: string | null;
  regency_id?: string | null;
  regency?: string | null;
  district_id?: string | null;
  district?: string | null;
  village_id?: string | null;
  village?: string | null;
}

export interface Area {
  id?: string;
  parent_id?: string | null;
  code?: string | null;
  name?: string | null;
  type?: string | null;
  subtype?: string | null;
  administrative_area?: AdministrativeArea | null;
  postal_code?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  location?: unknown | null;
  alias_name?: string | null;
}

// ---------- Service ----------
export interface ParentService {
  id?: string;
  parent_id?: string;
  name?: string | null;
  level?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  is_deleted: boolean;
  parent?: ParentService | null;
  alias_name?: string | null;
}

export interface Service {
  id?: string;
  parent_id?: string;
  name?: string | null;
  level?: string | null;
  mode?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  is_deleted: boolean;
  parent?: ParentService | null;
  alias_name?: string | null;
}

// ---------- Route ----------
export interface Route {
  id?: string;
  pricing_id?: string;
  area?: Area | null;
}

// ---------- Pricing ----------
export interface Pricing {
  id?: string;
  company_id?: string;
  service?: Service | null;
  origin?: Area | null;
  destination?: Area | null;
  pricing_schema?: string | null;
  unit?: string | null;
  price?: number | null;
  min_weight?: number | null;
  sla?: string | null;
  note?: string | null;
  is_active?: boolean;
  created_at?: string | null;
  updated_at?: string | null;
  routes?: Route[] | null;
}

// ---------- Response ----------
export type PricingResponse = Pricing[];

export interface ShippingVariant {
  id?: string;
  variant?: string;
}

export interface ShippingType {
  id?: string;
  name?: string;
  variants?: ShippingVariant[];
}

export interface ShippingMode {
  name?: string;
  types?: ShippingType[];
}

export interface ShippingCategory {
  id?: string;
  parent_id?: string | null;
  name?: string;
  level?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  is_deleted?: boolean;
  modes?: ShippingMode[];
  parent?: ShippingCategory | null;
}

export interface Route {
  id?: string;
  pricing_id?: string;
  area?: Area | null;
}

export interface User {
  id?: string;
  usergroup_id?: string;
  usergroup?: Usergroup;
  username?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  display_name?: string;
  phone?: string;
  status?: string | "active" | "inactive" | "suspended";
  usergroup_name?: string;
  permissions?: string[];
  is_verified?: boolean;
  social_id?: string;
  created_at?: string; // ISO datetime string
  updated_at?: string;
  last_login_at?: string;
  last_activity_at?: string;
  is_deleted?: boolean;
  avatar?: string;
}

export interface Usergroup {
  id?: string;
  name?: string;
  description?: string;
  permissions?: string[];
  created_at?: string;
  created_by?: string;
  updated_at?: string;
  updated_by?: string;
  is_deleted?: boolean;
}

export type GoogleUser = {
  social_id: string;
  email: string;
  name: string;
  picture?: string;
};

export interface ServiceCategory {
  id?: string;
  parent_id?: string;
  hs_code?: string;
  name_id?: string;
  name_en?: string;
  hs_level?: string;
  is_deleted?: boolean;
  parent?: object | null;
}

export interface ServiceType {
  id?: string;
  parent_id?: string;
  name?: string;
  level?: string;
  mode?: string;
  created_at?: string;
  updated_at?: string;
  is_deleted?: boolean;
  alias_name?: string;
  parent?: ServiceType;
}

export interface OrderDashboard {
  summary?: {
    active_request?: number;
    total_request?: number;
    submitted_bids?: number;
    active_orders?: number;
    completed_bid?: number;
    complete_bid?: number;
    unpaid_invoice?: number;
    complete_order?: number;
  };
  active_order?: OrderRequest[];
  active_request?: OrderRequest[];
  submitted_bids?: OrderRequest[];
}

// ---------- Company & User ----------
export interface CompanyUser {
  id?: string;
  usergroup_id?: string | null;
  username?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  display_name?: string;
  phone?: string;
  status?: string;
  is_verified?: boolean;
  social_id?: string;
  created_at?: string;
  updated_at?: string;
  last_login_at?: string;
  last_activity_at?: string;
  is_deleted?: boolean;
}

export interface Company {
  id?: string;
  owner_user?: CompanyUser | null;
  service_types?: ServiceType[] | null;
  operational_areas?: Area[] | null;
  type?: string;
  name?: string;
  brand?: string;
  entities?: string;
  industry?: string;
  address?: string;
  phone?: string;
  terms_of_payment?: number;
  files?: unknown | null;
  logo?: string;
  region?: Area;
  account_number?: string;
  account_name?: string;
  bank_name?: string;
  created_at?: string;
  updated_at?: string;
  verified_at?: string;
  no_npwp?: string;
  no_siup_nib?: string;
  is_owner?: boolean;
  is_pkp?: boolean;
  is_siupjpt?: boolean;
  is_pph23?: boolean;
  is_verified?: boolean;
  verify_status?: string;
}

// ---------- Type Category Detail ----------
export interface TypeCategoryDetail {
  imo_class?: string;
  un_number?: number;
  files?: unknown | null;
  temperature_regime?: number;
  temperature_controller?: string;
  humidity?: number;
  dimensions_width?: number;
  dimensions_height?: number;
  dimensions_length?: number;
  unit_dimension?: string;
}

// ---------- Associated Services ----------
export interface AssociatedServices {
  is_insurance?: boolean;
  is_customs_clearance?: boolean;
  is_certification?: boolean;
  is_inspection_services?: boolean;
  inscurance_amount?: number;
}

export interface Customer {
  id?: string;
  name?: string;
  contact_person?: string;
  email?: string;
  phone?: string;
  address?: string;
  finance_name?: string;
  finance_emails?: string[] | null;
  finance_address?: string;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface FreightTerm {
  id?: string;
  code?: string;
  description?: string;
  delivery_modes?: string[];
  created_at?: string;
  updated_at?: string;
  is_deleted?: boolean;
}

// ---------- Shipping Request ----------

export interface Vendor {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  is_active?: boolean;
  partner?: Company;
  created_at?: string;
  updated_at?: string;
}

export type LegStatus = "new" | "departed" | "arrived" | "disputed" | string;

export interface Leg {
  id: string;
  order_id: string;
  type: string; // "Place of loading" | "Place of discharge"
  area: Area;
  actual_arrived: string; // ISO date string
  actual_departed: string; // ISO date string
  status: LegStatus;
  received_by: string;
  disputed_note: string;
}

export interface OrderRequest {
  id?: string;
  company?: Company | null;
  carrier?: Company | null;
  customer?: Customer | null;
  vendor?: Vendor | null;
  reff_id?: string;
  freight_terms_id?: string;
  freight_terms?: FreightTerm | null;
  service?: Service | null;
  category?: ServiceCategory | null;
  code?: string;
  delivery_type?: string;
  type_category?: string;
  type_category_detail?: TypeCategoryDetail | null;
  origin?: Area | null;
  origin_port?: Area | null;
  destination?: Area | null;
  destination_port?: Area | null;
  container_quantity?: number;
  quantity_of_truck?: number;
  weight?: number;
  volume?: number;
  total_offers?: number;
  total_charges?: number;
  shipping_date?: string;
  eta_date?: string;
  expired_date?: string;
  note?: string;
  associated_services?: AssociatedServices | null;
  status?: string;
  document_status?: string;
  invoice_status?: string;
  payable_status?: string;
  received_by?: string;
  is_shipper_accepted?: boolean;
  is_carrier_accepted?: boolean;
  by_units?: boolean;
  created_at?: string;
  created_by?: string;
  updated_at?: string;
  delivered_at?: string;
  routes?: Leg[] | null;
  offer?: PricingOffer | null;
  price_quote?: number;
}

export interface FreightTerm {
  id?: string;
  delivery_modes?: string[];
  code?: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
  is_deleted?: boolean;
}

// ---------- Pricing Offer ----------
export interface PricingOffer {
  id?: string;
  request_id?: string;
  company?: Company | null;
  price?: number;
  valid_until?: string;
  sla?: number;
  note?: string;
  status?: string;
  created_at?: string;
  created_by?: string;
  updated_at?: string;
  request?: OrderRequest | null;
  is_pinned?: boolean;
}

// ---------- Notification ----------
export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  link?: string;
  channel: string;
  status: string;
  created_at: string;
}

export interface Bank {
  id: string;
  name?: string;
  payment_type?: string;
  account_number?: string;
}
