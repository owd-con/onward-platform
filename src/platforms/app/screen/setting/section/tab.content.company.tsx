import { IconLocation, IconSearch } from "@/assets/icons";
import { Avatar, Button, FileInput, Input, useEnigmaUI } from "@/components";
import SelectDropdown, {
  type SelectItem,
} from "@/platforms/app/components/select-dropdown";
import { AreaOptions } from "@/platforms/landing/components/ui/area";
import RemoteDropdown from "@/platforms/landing/components/ui/remote-dropdown";
import { useCompany } from "@/services/company/hooks";
import { useServices } from "@/services/services/hooks";
import type { RootState } from "@/services/store";
import type { Area, ServiceType } from "@/services/types";
import { usePresignedUploader } from "@/services/uploader/hooks";
import { extractIds } from "@/utils/common";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { UploaderSingle } from "./file.upload";
import type { PayloadCompany, PayloadCompanyFiles } from "./helper";

const initialFiles: PayloadCompanyFiles = {
  siup_nib: null,
  npwp: null,
  ktp_sim: null,
  pkp: null,
  sket23: null,
  power_of_attorney: null,
};

const TabContentCompany = () => {
  const Company = useSelector((state: RootState) => state.userProfile.company);
  const Form = useSelector((state: RootState) => state.form);
  const { upload, cancel, progress, isUploading, error } =
    usePresignedUploader("company");
  const { showToast } = useEnigmaUI();

  const { getCompaniesMe, updateCompaniesMe, updateCompaniesMeResult } =
    useCompany();

  const { getServicesList, getServicesListResult } = useServices();

  const [avatar, setAvatar] = useState<string | null>(null);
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

  const handleUploadLogo = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop() || "";
    const fixedName = `${type}-${Company?.id}.${ext}`;

    const { downloadUrl } = await upload(file, fixedName);

    handleChange("logo", downloadUrl);
  };

  const selectItem: SelectItem[] = [
    { label: "Yes", value: true },
    { label: "No", value: false },
  ];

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

    updateCompaniesMe(payload);
  };

  useEffect(() => {
    setFormCompany({
      logo: Company?.logo ?? "",
      name: Company?.name ?? "",
      brand: Company?.brand ?? "",
      entities: Company?.entities ?? "",
      industry: Company?.industry ?? "",
      phone: Company?.phone ?? "",
      region: Company?.region ?? null,
      address: Company?.address ?? "",

      // service_type_ids ini untuk carrier
      service_type_ids: Array.isArray(Company?.service_types)
        ? extractIds(Company.service_types)
        : [],

      // operational_area_ids ini untuk carrier
      operational_area_ids: Array.isArray(Company?.operational_areas)
        ? extractIds(Company.operational_areas)
        : [],

      // legal
      no_siup_nib: Company?.no_siup_nib ?? "",
      no_npwp: Company?.no_npwp ?? "",
      is_pkp:
        selectItem.find((item) => item.value === (Company?.is_pkp ?? false)) ??
        null,
      is_pph23:
        selectItem.find(
          (item) => item.value === (Company?.is_pph23 ?? false)
        ) ?? null,

      // is_siupjpt ini untuk carrier
      is_siupjpt:
        selectItem.find(
          (item) => item.value === (Company?.is_siupjpt ?? false)
        ) ?? null,
    });

    setFiles(Company?.files as PayloadCompanyFiles);

    setServiceType(Company?.service_types ?? []);
    setOperationArea(Company?.operational_areas ?? []);
  }, [Company]);

  useEffect(() => {
    if (updateCompaniesMeResult.isSuccess) {
      getCompaniesMe();

      showToast({
        message: "Data saved successfully",
        type: "success",
        position: "top-end",
        duration: 5000,
      });
    }
  }, [updateCompaniesMeResult]);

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
    <div className='flex-1 flex flex-col min-h-0'>
      <div className='flex flex-col space-y-3 lg:space-y-0 lg:flex-row lg:place-items-center place-content-between py-4 border-b border-base-300'>
        <div>
          <h1 className='text-xl font-bold leading-8'>{activeTitle}</h1>
          <p className='text-sm font-normal leading-5 text-base-content/50'>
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
            variant='primary'
            onClick={handleUpdate}
            isLoading={updateCompaniesMeResult.isLoading}
          >
            Save Changes
          </Button>
        </div>
      </div>

      <div className='min-h-0 h-full overflow-y-auto scroll-container'>
        <div
          ref={sectionRefs.company}
          data-id='company'
          className='border-b-2 border-dashed border-base-300 pb-6'
        >
          <div className='space-y-4 w-full lg:w-4xl py-4'>
            <FileInput
              placeholder='JPG or PNG (max. 500x500px)'
              prefix={
                <Avatar
                  placeholder={!formCompany?.logo}
                  mask='circle'
                  size='md'
                  src={formCompany?.logo ?? ""}
                >
                  A
                </Avatar>
              }
              size='md'
              label='company logo'
              accept='image/*'
              hint={
                isUploading
                  ? `Uploading… ${progress}%`
                  : "JPG or PNG (max.500x500px)"
              }
              onChange={(e) => handleUploadLogo(e, "logo")}
            />
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
              <Input
                required
                label='company name'
                placeholder='Write your company name'
                value={formCompany.name}
                onChange={(e) => handleChange("name", e.target.value)}
                error={Form.errors?.name as string}
              />
              <Input
                label='Industry'
                placeholder='Write your company legal name'
                value={formCompany.industry}
                onChange={(e) => handleChange("industry", e.target.value)}
                error={Form.errors?.industry as string}
              />
              <Input
                required
                label='Business Entity'
                placeholder='Write your company legal name'
                value={formCompany.entities}
                onChange={(e) => handleChange("entities", e.target.value)}
                error={Form.errors?.entities as string}
              />
              <Input
                label='company Phone number'
                placeholder='Write your company phone number'
                value={formCompany.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                error={Form.errors?.phone as string}
              />

              <div className='col-span-2 space-y-4'>
                <AreaOptions
                  required
                  label='Region'
                  placeholder='Write your company region of service'
                  value={formCompany.region}
                  onChange={(e) => handleChange("region", e)}
                  prefix={<IconLocation className='h-5 w-5 text-info' />}
                  type={"region"}
                  error={Form.errors?.region_id as string}
                />

                <Input
                  required
                  label='company address'
                  placeholder='Write your company address'
                  type='textarea'
                  value={formCompany.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  error={Form.errors?.address as string}
                />
              </div>
            </div>
          </div>
        </div>

        {Company?.type === "carrier" && (
          <div
            ref={sectionRefs.service}
            data-id='service'
            className='border-b-2 border-dashed border-base-300 pb-6'
          >
            <div className='py-4 border-b border-base-300'>
              <h1 className='text-xl font-bold leading-8'>
                Service & Operational
              </h1>
              <p className='text-sm font-normal leading-5 text-base-content/50'>
                Update your company legal information.
              </p>
            </div>
            <div className='space-y-4 w-full lg:w-4xl py-4'>
              <div className='flex gap-4'>
                <div className='flex-1'>
                  <RemoteDropdown<ServiceType>
                    required
                    multi
                    prefix={<IconSearch className='h-5 w-5' />}
                    label='Service type'
                    placeholder='choose your company service type'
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
                        <span className='text-base-content/50'>
                          {item?.mode}
                        </span>
                      </div>
                    )}
                    fetchData={fetchDataServices}
                    hook={getServicesListResult}
                    error={Form.errors?.service_type_ids as string}
                  />
                </div>

                <div className='flex-1'>
                  <AreaOptions
                    multi
                    label='Operational Areas'
                    placeholder='choose your company Operational Areas'
                    value={operationArea}
                    onChange={setOperationArea}
                    prefix={<IconLocation className='h-5 w-5 text-info' />}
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
          data-id='legal'
          className='border-b-2 border-dashed border-base-300 pb-6'
        >
          <div className='py-4 border-b border-base-300'>
            <h1 className='text-xl font-bold leading-8'>Legal Information</h1>
            <p className='text-sm font-normal leading-5 text-base-content/50'>
              Update your company legal information.
            </p>
          </div>
          <div className='space-y-4 w-full lg:w-4xl py-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              {/* siup nib */}
              <Input
                label='SIUP/NIB No.'
                placeholder='Write your company license'
                value={formCompany.no_siup_nib}
                onChange={(e) => handleChange("no_siup_nib", e.target.value)}
                error={Form.errors?.no_siup_nib as string}
              />

              {/* npwp */}
              <Input
                label='NPWP No.'
                placeholder='Write your company tax number'
                value={formCompany.no_npwp}
                onChange={(e) => handleChange("no_npwp", e.target.value)}
                error={Form.errors?.no_npwp as string}
              />

              {/* pkp */}
              <SelectDropdown
                label='PKP'
                placeholder='choose...'
                data={selectItem}
                value={formCompany.is_pkp}
                onChange={(v) => handleChange("is_pkp", v)}
                error={Form.errors?.is_pkp as string}
                onClear={() => handleChange("is_pkp", null)}
              />

              {/* pph23 */}

              <SelectDropdown
                label='PPH23'
                placeholder='choose...'
                data={selectItem}
                value={formCompany.is_pph23}
                onChange={(v) => handleChange("is_pph23", v)}
                error={Form.errors?.is_pph23 as string}
                onClear={() => handleChange("is_pph23", null)}
              />

              <SelectDropdown
                label='SIUP-JPT'
                placeholder='choose...'
                data={selectItem}
                value={formCompany.is_siupjpt}
                onChange={(v) => handleChange("is_siupjpt", v)}
                error={Form.errors?.is_siupjpt as string}
                onClear={() => handleChange("is_siupjpt", null)}
                hidden={Company?.type === "shipper"}
              />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <UploaderSingle
                namespace='legal'
                label='SIUP / NIB Document'
                initialUrl={files?.siup_nib}
                hint='Accept PDF / Image file, max (5Mb)'
                accept='application/pdf,image/*'
                onChange={(url) => handleFileChange("siup_nib", url)}
                buildFilename={() => {
                  return `siup-${Company?.id}`;
                }}
                hidden={Company?.type === "shipper"}
              />

              <UploaderSingle
                namespace='legal'
                label='NPWP Document'
                initialUrl={files?.npwp}
                hint='Accept PDF / Image file, max (5Mb)'
                accept='application/pdf,image/*'
                onChange={(url) => handleFileChange("npwp", url)}
                buildFilename={() => {
                  return `npwp-${Company?.id}`;
                }}
              />

              <UploaderSingle
                namespace='legal'
                label='SP-PKP Document'
                hint='Accept PDF file, max (5Mb)'
                accept='application/pdf'
                onChange={(url) => handleFileChange("pkp", url)}
                buildFilename={() => {
                  return `spkp-${Company?.id}`;
                }}
                hidden={
                  formCompany.is_pkp === null ||
                  formCompany.is_pkp?.value === false
                }
              />

              <UploaderSingle
                namespace='legal'
                label='S-KET PP23'
                hint='Accept PDF / Image file, max (5Mb)'
                accept='application/pdf,image/*'
                onChange={(url) => handleFileChange("sket23", url)}
                buildFilename={() => {
                  return `sket-${Company?.id}`;
                }}
                hidden={
                  formCompany.is_pph23 === null ||
                  formCompany.is_pph23?.value === false
                }
              />

              <UploaderSingle
                namespace='legal'
                label='KTP/SIM'
                hint='Accept PDF / Image file, max (5Mb)'
                accept='application/pdf,image/*'
                onChange={(url) => handleFileChange("sket23", url)}
                buildFilename={() => {
                  return `ktp-${Company?.id}`;
                }}
              />
              {/* <FileInput
                size='md'
                label='POWER OF ATTORNEY'
                hint='Max. 5mb'
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setAvatar(URL.createObjectURL(file));
                  }
                }}
                hidden={Company?.type === "shipper"}
              /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabContentCompany;
