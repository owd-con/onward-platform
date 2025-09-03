export type PayloadCompany = {
  logo: string;
  name: string;
  brand: string;
  entities: string;
  industry: string;
  phone: string;
  region_id: string;
  address: string;
  is_pkp: boolean;
  is_pph23: boolean;
  is_siupjpt?: boolean;
  no_siup_nib: string;
  no_npwp: string;
  service_type_ids?: string[];
  operational_area_ids?: string[];
  files?: PayloadCompanyFiles;
};

export interface PayloadCompanyFiles {
  siup_nib: string | null;
  npwp: string | null;
  ktp_sim: string | null;
  pkp: string | null;
  sket23: string | null;
  power_of_attorney: string | null;
}
