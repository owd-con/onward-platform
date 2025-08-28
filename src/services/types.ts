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
  username?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  usergroup_name?: string;
  permissions?: string[];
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
  created_at?: string;
  updated_at?: string;
  is_deleted?: boolean;
  alias_name?: boolean;
  parent?: ServiceType;
}
