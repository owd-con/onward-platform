import { IconLocation, IconSearch } from "@/assets/icons";
import { Button, Input, RemoteSelect, useEnigmaUI } from "@/components";

import { useCompany } from "@/services/company/hooks";
import { useServices } from "@/services/services/hooks";
import type { RootState } from "@/services/store";
import type { Area, ServiceType } from "@/services/types";
import { extractIds } from "@/utils/common";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { UploaderSingle } from "./file.upload";
import type { PayloadCompany, PayloadCompanyFiles } from "./helper";
import { AreaOptions } from "@/shared/components";

const industries: SelectItem[] = [
  { label: "Agricultural Product", value: "Agricultural Product" },
  { label: "Raw Materials", value: "Raw Materials" },
  { label: "Finished Product", value: "Finished Product" },
  { label: "Medical Product", value: "Medical Product" },
  { label: "General Cargo", value: "General Cargo" },
  { label: "Electronic Goods", value: "Electronic Goods" },
  { label: "Automotive Product", value: "Automotive Product" },
  { label: "Dangerous Good", value: "Dangerous Good" },
  { label: "Hazardous Goods", value: "Hazardous Goods" },
  { label: "Food And Beverage", value: "Food And Beverage" },
];

const businessEntities: SelectItem[] = [
  { label: "PT", value: "PT" },
  { label: "CV", value: "CV" },
  { label: "Firma", value: "Firma" },
  { label: "UD", value: "UD" },
  { label: "BUMN", value: "BUMN" },
  { label: "Koperasi", value: "Koperasi" },
  { label: "Yayasan", value: "Yayasan" },
];

const initialFiles: PayloadCompanyFiles = {
  siup_nib: null,
  npwp: null,
  ktp_sim: null,
  pkp: null,
  sket23: null,
  power_of_attorney: null,
};

type SelectItem = {
  label: string;
  value: string | boolean;
};

const TabContentCompany = () => {
  const Company = useSelector((state: RootState) => state.userProfile.company);
  const Form = useSelector((state: RootState) => state.form);
  const { showToast } = useEnigmaUI();

  const { getCompaniesMe, verifyCompanies, verifyCompaniesResult } =
    useCompany();

  const { getServicesList, getServicesListResult } = useServices();

  const [serviceType, setServiceType] = useState<ServiceType[]>([]);
  const [operationArea, setOperationArea] = useState<Area[]>([]);
  const [files, setFiles] = useState<PayloadCompanyFiles>(initialFiles);

  const [formCompany, setFormCompany] = useState<{
    logo: string;
    name: string;
    brand: string;
    entities: string;
    industry: string;
    phone: string;
    region: Area | null;
    address: string;

    // service
    service_type_ids?: string[];
    operational_area_ids?: string[];

    // legal
    no_siup_nib: string;
    no_npwp: string;
    is_pkp: SelectItem | null;
    is_pph23: SelectItem | null;
    is_siupjpt: SelectItem | null;
  }>({
    logo: "",
    name: "",
    brand: "",
    entities: "",
    industry: "",
    phone: "",
    region: null,
    address: "",

    // service
    service_type_ids: [],
    operational_area_ids: [],

    // legal
    no_siup_nib: "",
    no_npwp: "",
    is_pkp: null,
    is_pph23: null,
    is_siupjpt: null,
  });

  const handleChange = (field: string, value: string | object | null) => {
    setFormCompany((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (
    key: keyof PayloadCompanyFiles,
    url: string | null
  ) => {
    setFiles((prev) => ({ ...prev, [key]: url }));
  };

  const selectItem: SelectItem[] = [
    { label: "Yes", value: true },
    { label: "No", value: false },
  ];

  const selectedIndustry =
    industries.find((i) => i.label === formCompany.industry) ?? null;

  const selectedEntities =
    businessEntities.find((i) => i.label === formCompany.entities) ?? null;

  const fetchDataServices = (page?: number, search?: string) => {
    getServicesList({
      level: "type",
      page,
      search,
    });
  };

  // title tracking
  const [activeTitle, setActiveTitle] = useState("Company Information");
  const sectionRefs = {
    company: useRef<HTMLDivElement>(null),
    service: useRef<HTMLDivElement>(null),
    legal: useRef<HTMLDivElement>(null),
  };

  const handleUpdate = () => {
    function omit<T extends object, K extends keyof T>(
      obj: T,
      keys: K[]
    ): Omit<T, K> {
      const clone = { ...obj };
      keys.forEach((key) => {
        delete clone[key];
      });
      return clone;
    }

    const payload: PayloadCompany = {
      ...omit(
        formCompany,
        Company?.type === "shipper"
          ? ["region", "operational_area_ids", "is_siupjpt", "service_type_ids"]
          : ["region"]
      ),
      region_id: formCompany.region?.id ?? "",
      is_pkp: (formCompany.is_pkp?.value as boolean) ?? false,
      is_pph23: (formCompany.is_pph23?.value as boolean) ?? false,
    };

    if (Company?.type === "carrier") {
      if (serviceType?.length > 0) {
        payload.service_type_ids = extractIds(serviceType);
      }

      if (operationArea?.length > 0) {
        payload.operational_area_ids = extractIds(operationArea);
      }

      payload.is_siupjpt = (formCompany.is_siupjpt?.value as boolean) ?? false;
    }

    payload.files = files;

    verifyCompanies(payload);
  };

  useEffect(() => {
    if (verifyCompaniesResult.isSuccess) {
      getCompaniesMe();

      showToast({
        message: "Data saved successfully",
        type: "success",
        position: "top-end",
        duration: 5000,
      });
    }
  }, [verifyCompaniesResult]);

  useEffect(() => {
    getCompaniesMe();
  }, []);

  // observer
  useEffect(() => {
    const container = document.querySelector(".scroll-container");
    if (!container) return;

    const handleScroll = () => {
      const sections = [
        {
          id: "company",
          title: "Company Information",
          ref: sectionRefs.company,
        },
        {
          id: "service",
          title: "Service & Operational",
          ref: sectionRefs.service,
        },
        { id: "legal", title: "Legal Information", ref: sectionRefs.legal },
      ];

      const container = document.querySelector(".scroll-container");
      if (!container) return;

      const containerTop = container.getBoundingClientRect().top - 30; // offset sesuai header/tabs

      let currentSection = sections[0]; // default ke section pertama

      sections.forEach((section) => {
        const el = section.ref.current;
        if (!el) return;
        const sectionTop = el.getBoundingClientRect().top;

        // update kalau section ini sudah melewati batas atas
        if (sectionTop <= containerTop) {
          currentSection = section;
        }
      });

      if (currentSection && currentSection.title !== activeTitle) {
        setActiveTitle(currentSection.title);
      }
    };

    container.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check

    return () => container.removeEventListener("scroll", handleScroll);
  }, [sectionRefs]);

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex flex-col space-y-3 lg:space-y-0 lg:flex-row lg:place-items-center place-content-between py-4 border-b border-base-300">
        <div>
          <h1 className="text-xl font-bold leading-8">{activeTitle}</h1>
          <p className="text-sm font-normal leading-5 text-base-content/50">
            {activeTitle === "Company Information" &&
              "Update your company information here."}
            {activeTitle === "Service & Operational" &&
              "Update your company legal information."}
            {activeTitle === "Legal Information" &&
              "Update your company legal information."}
          </p>
        </div>

        <div>
          <Button
            variant="primary"
            onClick={handleUpdate}
            isLoading={verifyCompaniesResult.isLoading}
          >
            Submit Verification
          </Button>
        </div>
      </div>

      <div className="min-h-0 h-full overflow-y-auto scroll-container">
        <div
          ref={sectionRefs.company}
          data-id="company"
          className="border-b-2 border-dashed border-base-300 pb-6"
        >
          <div className="space-y-1 lg:space-y-4 w-full lg:w-4xl py-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="col-span-2 lg:col-span-1">
              <Input
                required
                label="company name"
                placeholder="Write your brand name"
                value={formCompany.brand}
                onChange={(e) => handleChange("brand", e.target.value)}
                error={Form.errors?.brand as string}
              />
            </div>
            <div className="col-span-2 lg:col-span-1">
              <Input
                label="company legal name"
                placeholder="Write your company legal name"
                value={formCompany.name}
                onChange={(e) => handleChange("name", e.target.value)}
                error={Form.errors?.name as string}
              />
            </div>

            <div className="col-span-2 lg:col-span-1 w-full">
              <RemoteSelect
                label="Industry"
                placeholder="choose..."
                data={industries}
                value={selectedIndustry}
                renderItem={(item) => item.label}
                getLabel={(item) => item.label}
                onChange={(v) => handleChange("industry", v.value as string)}
                error={Form.errors?.industry as string}
                onClear={() => handleChange("industry", null)}
              />
            </div>

            <div className="col-span-2 lg:col-span-1">
              <RemoteSelect
                label="Business Entity"
                placeholder="choose..."
                data={businessEntities}
                renderItem={(item) => item.label}
                getLabel={(item) => item.label}
                value={selectedEntities}
                onChange={(v) => handleChange("entities", v.value as string)}
                error={Form.errors?.entities as string}
                onClear={() => handleChange("entities", null)}
              />
            </div>

            <div className="col-span-2 lg:col-span-1">
              <Input
                label="company Phone number"
                placeholder="Write your company phone number"
                value={formCompany.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                error={Form.errors?.phone as string}
              />
            </div>

            <div className="col-span-2 lg:col-span-1">
              <AreaOptions
                required
                label="Region"
                placeholder="Write your company region of service"
                value={formCompany.region}
                onChange={(e) => handleChange("region", e)}
                prefix={<IconLocation className="h-5 w-5 text-info" />}
                type={"region"}
                error={Form.errors?.region_id as string}
              />
            </div>

            <div className="col-span-2 space-y-4">
              <Input
                required
                label="company address"
                placeholder="Write your company address"
                type="textarea"
                value={formCompany.address}
                onChange={(e) => handleChange("address", e.target.value)}
                error={Form.errors?.address as string}
              />
            </div>
          </div>
        </div>

        {Company?.type === "carrier" && (
          <div
            ref={sectionRefs.service}
            data-id="service"
            className="border-b-2 border-dashed border-base-300 pb-6"
          >
            <div className="py-4 border-b border-base-300">
              <h1 className="text-xl font-bold leading-8">
                Service & Operational
              </h1>
              <p className="text-sm font-normal leading-5 text-base-content/50">
                Update your company legal information.
              </p>
            </div>
            <div className="space-y-4 w-full lg:w-4xl py-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <RemoteSelect<ServiceType>
                    required
                    multi
                    prefix={<IconSearch className="h-5 w-5" />}
                    label="Service type"
                    placeholder="choose your company service type"
                    values={serviceType}
                    onChangeMulti={(v) => setServiceType(v)}
                    getLabel={(item) =>
                      `${item?.name} - ${item?.mode}` as string
                    }
                    renderItem={(item) => (
                      <div
                        className={clsx(
                          "flex place-items-center place-content-between"
                        )}
                      >
                        {item?.name}
                        <span className="text-base-content/50">
                          {item?.mode}
                        </span>
                      </div>
                    )}
                    fetchData={fetchDataServices}
                    hook={getServicesListResult}
                    error={Form.errors?.service_type_ids as string}
                  />
                </div>

                <div className="flex-1">
                  <AreaOptions
                    multi
                    label="Operational Areas"
                    placeholder="choose your company Operational Areas"
                    value={operationArea}
                    onChange={setOperationArea}
                    prefix={<IconLocation className="h-5 w-5 text-info" />}
                    type={"region"}
                    error={Form.errors?.operational_area_ids as string}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        <div
          ref={sectionRefs.legal}
          data-id="legal"
          className="border-b-2 border-dashed border-base-300 pb-6"
        >
          <div className="py-4 border-b border-base-300">
            <h1 className="text-xl font-bold leading-8">Legal Information</h1>
            <p className="text-sm font-normal leading-5 text-base-content/50">
              Update your company legal information.
            </p>
          </div>
          <div className="space-y-4 w-full lg:w-4xl py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* siup nib */}
              <Input
                label="SIUP/NIB No."
                placeholder="Write your company license"
                value={formCompany.no_siup_nib}
                onChange={(e) => handleChange("no_siup_nib", e.target.value)}
                error={Form.errors?.no_siup_nib as string}
              />

              {/* npwp */}
              <Input
                label="NPWP No."
                placeholder="Write your company tax number"
                value={formCompany.no_npwp}
                onChange={(e) => handleChange("no_npwp", e.target.value)}
                error={Form.errors?.no_npwp as string}
              />

              {/* pkp */}
              <RemoteSelect
                label="PKP"
                placeholder="choose..."
                data={selectItem}
                value={formCompany.is_pkp}
                getLabel={(item) => item.label}
                renderItem={(item) => item.label}
                onChange={(v) => handleChange("is_pkp", v)}
                error={Form.errors?.is_pkp as string}
                onClear={() => handleChange("is_pkp", null)}
              />

              {/* pph23 */}

              <RemoteSelect
                label="PPH23"
                placeholder="choose..."
                data={selectItem}
                value={formCompany.is_pph23}
                getLabel={(item) => item.label}
                renderItem={(item) => item.label}
                onChange={(v) => handleChange("is_pph23", v)}
                error={Form.errors?.is_pph23 as string}
                onClear={() => handleChange("is_pph23", null)}
              />

              <RemoteSelect
                label="SIUP-JPT"
                placeholder="choose..."
                data={selectItem}
                value={formCompany.is_siupjpt}
                renderItem={(item) => item.label}
                getLabel={(item) => item.label}
                onChange={(v) => handleChange("is_siupjpt", v)}
                error={Form.errors?.is_siupjpt as string}
                onClear={() => handleChange("is_siupjpt", null)}
                hidden={Company?.type === "shipper"}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <UploaderSingle
                namespace="legal"
                label="SIUP / NIB Document"
                initialUrl={files?.siup_nib}
                hint="Accept PDF / Image file, max (5Mb)"
                accept="application/pdf,image/*"
                onChange={(url) => handleFileChange("siup_nib", url)}
                buildFilename={() => {
                  return `siup-${Company?.id}`;
                }}
                hidden={Company?.type === "shipper"}
                errorMsg={Form.errors?.["files.siup_nib"] as string}
              />

              <UploaderSingle
                namespace="legal"
                label="NPWP Document"
                initialUrl={files?.npwp}
                hint="Accept PDF / Image file, max (5Mb)"
                accept="application/pdf,image/*"
                onChange={(url) => handleFileChange("npwp", url)}
                buildFilename={() => {
                  return `npwp-${Company?.id}`;
                }}
                errorMsg={Form.errors?.["files.npwp"] as string}
              />

              <UploaderSingle
                namespace="legal"
                label="SP-PKP Document"
                initialUrl={files?.pkp}
                hint="Accept PDF file, max (5Mb)"
                accept="application/pdf"
                onChange={(url) => handleFileChange("pkp", url)}
                buildFilename={() => {
                  return `spkp-${Company?.id}`;
                }}
                hidden={
                  formCompany.is_pkp === null ||
                  formCompany.is_pkp?.value === false
                }
                errorMsg={Form.errors?.["files.pkp"] as string}
              />

              <UploaderSingle
                namespace="legal"
                label="S-KET PP23"
                initialUrl={files?.sket23}
                hint="Accept PDF / Image file, max (5Mb)"
                accept="application/pdf,image/*"
                onChange={(url) => handleFileChange("sket23", url)}
                buildFilename={() => {
                  return `sket-${Company?.id}`;
                }}
                hidden={
                  formCompany.is_pph23 === null ||
                  formCompany.is_pph23?.value === false
                }
                errorMsg={Form.errors?.["files.sket23"] as string}
              />

              <UploaderSingle
                namespace="legal"
                label="KTP/SIM"
                initialUrl={files?.ktp_sim}
                hint="Accept PDF / Image file, max (5Mb)"
                accept="application/pdf,image/*"
                onChange={(url) => handleFileChange("ktp_sim", url)}
                buildFilename={() => {
                  return `ktp-${Company?.id}`;
                }}
                errorMsg={Form.errors?.["files.ktp_sim"] as string}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabContentCompany;
