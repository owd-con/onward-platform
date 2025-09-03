/* eslint-disable @typescript-eslint/no-explicit-any */
import clsx from "clsx";
import type { Dayjs } from "dayjs";
import { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { HiDocumentCheck } from "react-icons/hi2";
import {
  IoCalendarOutline,
  IoDocumentText,
  IoShieldCheckmark,
} from "react-icons/io5";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { useOrderFreight } from "@/services/order/freight/hooks";
import { useOrderRequest } from "@/services/order/request/hooks";
import { useServicesCategory } from "@/services/services/category/hooks";
import { useServices } from "@/services/services/hooks";
import type { RootState } from "@/services/store";
import type {
  Area,
  FreightTerm,
  ServiceCategory,
  ServiceType,
} from "@/services/types";

import { AreaOptions } from "@/platforms/landing/components/ui/area";
import RemoteDropdown from "@/platforms/landing/components/ui/remote-dropdown";
import {
  isFieldVisible,
  SERVICE_MAPPING,
  toNum,
} from "@/platforms/landing/screen/explore/components/helper";
import {
  categoryOptions,
  imoClass,
  serviceOptions,
} from "@/platforms/landing/screen/explore/components/option";
import type {
  LocationType,
  SelectOptionValue,
} from "@/platforms/landing/screen/explore/components/types";

import {
  IconCustomsClearance,
  IconDot,
  IconLocation,
  IconSearch,
} from "@/assets/icons";
import {
  Button,
  Checkbox,
  DatePicker,
  Input,
  RadioButtons,
  useEnigmaUI,
} from "@/components";

import { Page } from "../../components/layout";

const CreateScreen = () => {
  const navigate = useNavigate();
  const { showToast } = useEnigmaUI();

  const FormState = useSelector((state: RootState) => state.form);
  const { getServicesCategory, getServicesCategoryResult } =
    useServicesCategory();

  const {
    getServicesList: getServicesListType,
    getServicesListResult: servicesTypeResult,
  } = useServices();

  const {
    getServicesList: getServicesListVariant,
    getServicesListResult: servicesVariantResult,
  } = useServices();

  const { getOrderFreightTerms, getOrderFreightTermsResult } =
    useOrderFreight();

  const { createOrderRequest, createOrderRequestResult } = useOrderRequest();

  // state
  const [category, setCategory] = useState<ServiceCategory | null>(null);
  const [type, setType] = useState<string>("");

  // hazardous
  const [imo_class, setIC] = useState<SelectOptionValue | null>(null);
  const [um_number, setUN] = useState<number | null>(null);

  // perishable
  const [temperature_regime, setTR] = useState<number | null>(null);
  const [humidity, setHum] = useState<number | null>(null);

  // oversized
  const [dimensions, setDims] = useState<{
    height: string;
    length: string;
    width: string;
  }>({
    height: "0",
    length: "0",
    width: "0",
  });

  const [serviceOpt, setOpt] = useState<string>("ROAD");
  const [service, setSvc] = useState<ServiceType | null>(null);
  const [container, setCont] = useState<ServiceType | null>(null);

  const [variantData, setVD] = useState<ServiceType[]>([]);
  const [byUnit, setBU] = useState<boolean>(false);

  // shipping info
  const [shipInfo, setSI] = useState<{
    weight: string;
    container_quantity: string;
    quantity_of_truck: string;
    volume: string;
  }>({
    weight: "0",
    container_quantity: "0",
    quantity_of_truck: "0",
    volume: "0",
  });

  const [items, setItems] = useState<
    {
      height: string;
      length: string;
      width: string;
      unit_dimension: string;
      quantity: number;
      weight: string;
      unit_weight: string;
    }[]
  >([
    {
      height: "0",
      length: "0",
      width: "0",
      unit_dimension: "m",
      quantity: 0,
      weight: "0",
      unit_weight: "kg",
    },
  ]);

  const [origin, setOrigin] = useState<Area | null>(null);
  const [destination, setDestination] = useState<Area | null>(null);
  const [freight, setFreight] = useState<FreightTerm | null>(null);
  const [freightType, setFreightType] = useState<string>("");

  const [shippingAt, setShippingAt] = useState<Dayjs | null>(null);
  const [expiredAt, setExpiredAt] = useState<Dayjs | null>(null);

  const [associated, setAssociated] = useState<{
    is_insurance: boolean;
    is_customs_clearance: boolean;
    is_certification: boolean;
    is_inspection_services: boolean;
    inscurance_amount: number;
  }>({
    is_insurance: false,
    is_customs_clearance: false,
    is_certification: false,
    is_inspection_services: false,
    inscurance_amount: 0,
  });
  const [note, setNote] = useState<string>("");

  const areaType = {
    ROAD: "",
    SEA: "seaport",
    AIR: "airport",
  }[serviceOpt];

  const fetchData = (page?: number, search?: string) => {
    getServicesCategory({ page, search, order_by: "hs_code" });
  };

  const fetchDataServices = (page?: number, search?: string) => {
    getServicesListType({
      level: "type",
      mode: serviceOpt,
      page,
      search,
      order_by: "name",
    });
  };

  const fetchDataServiceDetail = (page?: number, search?: string) => {
    if (service) {
      getServicesListVariant({
        level: "variant",
        parent_id: service?.id,
        page,
        search,
        order_by: "name",
      });
    }
  };

  const fetchDataFreight = (page?: number) => {
    if (service) {
      getOrderFreightTerms({
        page,
        type: freightType ?? "",
        order_by: "description",
      });
    }
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        height: "0",
        length: "0",
        width: "0",
        unit_dimension: "m",
        quantity: 0,
        weight: "0",
        unit_weight: "kg",
      },
    ]);
  };

  const updateItem = (index: number, key: string, value: string | number) => {
    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      [key]: value,
    };
    setItems(newItems);
  };

  const removeItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  function getServiceType(
    origin: "region" | "airport" | "seaport",
    destination: "region" | "airport" | "seaport"
  ) {
    return SERVICE_MAPPING[origin][destination];
  }

  const freightLabel = {
    DTD: "Door to Door",
    PTP: "Port to Port",
    DTP: "Door to Port",
    PTD: "Port to Dort",
  }[freightType];

  const buildPayload = () => {
    // build category
    let categoryPayload: any = {
      category_id: category?.id ?? null,
      type,
    };

    switch (type) {
      case "hazardous":
        categoryPayload = {
          ...categoryPayload,
          imo_class: imo_class?.value ?? null,
          um_number: toNum(um_number),
        };
        break;

      case "perishable":
        categoryPayload = {
          ...categoryPayload,
          temperature_regime: toNum(temperature_regime),
          temperature_controller: "C",
          humidity: toNum(humidity),
        };
        break;

      case "oversized":
        categoryPayload = {
          ...categoryPayload,
          dimensions_height: toNum(dimensions.height),
          dimensions_length: toNum(dimensions.length),
          dimensions_width: toNum(dimensions.width),
          unit_dimension: "m",
        };
        break;

      case "liquid":
        categoryPayload = {
          ...categoryPayload,
        };
        break;
    }

    return {
      // service
      service_id: container?.id ?? service?.id ?? null,

      // category
      category: categoryPayload,

      // schedule
      shipping_at: shippingAt?.format("YYYY-MM-DD") ?? null,
      expired_at: expiredAt?.format("YYYY-MM-DD") ?? null,

      origin_id: origin?.id,
      // origin_port_id: serviceOpt === "AIR" ? origin?.id : null,
      destination_id: destination?.id,
      // destination_port_id: serviceOpt === "AIR" ? destination?.id : null,

      // freight terms (lookup setelah aturan)
      freight_terms_id: freight?.id,

      // shipping option
      by_units: byUnit,
      shipping_info: byUnit
        ? null
        : {
            weight: toNum(shipInfo.weight),
            container_quantity: toNum(shipInfo.container_quantity),
            quantity_of_truck: toNum(shipInfo.quantity_of_truck),
          },

      // extra services
      associated_services: {
        ...associated,
        inscurance_amount: toNum(associated.inscurance_amount),
      },

      // notes
      note,

      // items
      items: byUnit
        ? items.map((it) => ({
            height: toNum(it.height),
            length: toNum(it.length),
            width: toNum(it.width),
            unit_dimension: it.unit_dimension,
            quantity: toNum(it.quantity),
            weight: toNum(it.weight),
            unit_weight: it.unit_weight,
          }))
        : null,
    };
  };

  const handleSubmit = () => {
    const payload = buildPayload();
    createOrderRequest(payload);
  };

  useEffect(() => {
    fetchDataServices(1); // page 1, search kosong
  }, [serviceOpt]);

  useEffect(() => {
    fetchDataServiceDetail(1); // page 1, search kosong
  }, [service]);

  useEffect(() => {
    if (servicesVariantResult?.isSuccess) {
      setVD(servicesVariantResult?.data?.data);

      if (servicesVariantResult?.data?.meta?.total === 0) {
        setBU(true);
      } else {
        setBU(false);
      }
    }
  }, [servicesVariantResult]);

  useEffect(() => {
    if (origin && destination) {
      const s = getServiceType(
        origin.type as LocationType,
        destination.type as LocationType
      );
      setFreightType(s);

      fetchDataFreight(1);
    }
  }, [origin, destination]);

  useEffect(() => {
    if (createOrderRequestResult?.isSuccess) {
      showToast({
        message: "Data saved successfully",
        type: "success",
        position: "top-end",
        duration: 5000,
      });
      navigate("/a/request", { replace: true });
    }
  }, [createOrderRequestResult]);

  const handleChangeInput = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    onChange: (value: number) => void
  ) => {
    const raw = e.target.value.replace(/[^0-9.]/g, "");

    // hapus titik ekstra
    const parts = raw.split(".");
    const normalized =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : raw;

    // parsing ke number hanya jika valid
    if (normalized === "" || normalized === ".") {
      // jangan panggil onChange, biarkan user ketik titik
      return;
    }

    const parsed = parseFloat(normalized);
    onChange(parsed);
  };

  return (
    <Page className='h-full flex flex-col min-h-0'>
      <Page.Header
        title='Quick Request'
        subtitle='Create a request so that our team can provide you a tailor-made offer.'
        actionDisabled={false}
      />
      <Page.Body className='flex flex-col flex-1 space-y-6 lg:space-y-0 min-h-0 lg:gap-5'>
        <div className='bg-base-100 rounded-xl p-4 shadow-sm flex-1 flex flex-col min-h-0 gap-5 '>
          <div className='flex-1 flex flex-col min-h-0 gap-5 overflow-y-auto'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 divide-x divide-base-300'>
              <div className='flex flex-col space-y-5 pe-6'>
                <div className='text-base font-bold leading-7'>
                  Cargo details
                </div>
                <div className='flex flex-col space-y-5'>
                  <RemoteDropdown<ServiceCategory>
                    required
                    prefix={<IconSearch className='h-5 w-5' />}
                    label='category (HS Code)'
                    placeholder='select product category'
                    value={category}
                    onChange={setCategory}
                    onClear={() => {
                      setCategory(null);
                      setType("");
                    }}
                    getLabel={(item) => item.name_en ?? ""}
                    renderItem={(item) => (
                      <div
                        className={clsx(
                          "flex place-items-center place-content-between"
                        )}
                      >
                        {item.name_en}
                        <span className='text-base-content/50'>
                          {item?.hs_code}
                        </span>
                      </div>
                    )}
                    fetchData={fetchData}
                    hook={getServicesCategoryResult}
                    error={FormState.errors["category.category_id"] as string}
                  />

                  {category && (
                    <>
                      <RadioButtons
                        options={categoryOptions}
                        value={type}
                        onChange={setType}
                        className='!grid grid-cols-2 lg:grid-cols-4'
                        activeClassName='!border-primary !text-primary !font-semibold'
                        itemClassName={`!text-sm !rounded !font-normal ${
                          FormState.errors["category.type"]
                            ? "!text-error !border-error"
                            : ""
                        }`}
                      />

                      {(FormState.errors["category.type"] as string) && (
                        <div className='-mt-5 text-error text-xs font-medium leading-[1.66] pt-1'>
                          {FormState.errors["category.type"] as string}
                        </div>
                      )}
                    </>
                  )}

                  {type === "hazardous" && (
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-3'>
                      <RemoteDropdown<SelectOptionValue>
                        required
                        label='imo class'
                        placeholder='select or search from dropdown'
                        value={imo_class}
                        onChange={setIC}
                        onClear={() => setIC(null)}
                        getLabel={(item) => item.label_en ?? ""}
                        renderItem={(item) => item.label_en}
                        data={imoClass}
                        error={FormState.errors["category.imo_class"] as string}
                      />

                      <Input
                        label='um number'
                        required
                        placeholder='0'
                        value={um_number ?? undefined}
                        onChange={(e) => handleChangeInput(e, setUN)}
                        error={FormState.errors["category.um_number"] as string}
                      />
                    </div>
                  )}

                  {type === "perishable" && (
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-3'>
                      <Input
                        required
                        label='temperature regime'
                        suffix='&deg;C'
                        placeholder='0'
                        value={temperature_regime ?? undefined}
                        onChange={(e) => handleChangeInput(e, setTR)}
                        error={
                          FormState.errors[
                            "category.temperature_regime"
                          ] as string
                        }
                      />
                      <Input
                        label='humidity'
                        placeholder='0'
                        type='number'
                        value={humidity ?? undefined}
                        onChange={(e) => handleChangeInput(e, setHum)}
                      />
                    </div>
                  )}

                  {type === "oversized" && (
                    <>
                      <div className='flex items-end  group'>
                        <Input
                          label='dimension'
                          placeholder='0'
                          type='number'
                          className={`text-center !border-r-0 !rounded-r-none focus:!shadow-none
                         group-focus-within:!border-(--input-color)
                         group-hover:!border-(--input-color) ${
                           FormState.errors["category.dimensions_length"]
                             ? "!border-error"
                             : ""
                         }`}
                          step={0.1}
                          suffix={
                            <span className='text-base-content/50'>
                              &times;
                            </span>
                          }
                          value={dimensions.length}
                          onChange={(e) =>
                            setDims({
                              ...dimensions,
                              length: e.target.value,
                            })
                          }
                        />
                        <Input
                          placeholder='0'
                          type='number'
                          step={0.1}
                          suffix={
                            <span className='text-base-content/50'>
                              &times;
                            </span>
                          }
                          className={`text-center !border-r-0 !border-l-0 !rounded-r-none !rounded-l-none
                         focus:!shadow-none
                         group-focus-within:!border-(--input-color)
                         group-hover:!border-(--input-color) ${
                           FormState.errors["category.dimensions_width"]
                             ? "!border-error"
                             : ""
                         }`}
                          value={dimensions.width}
                          onChange={(e) =>
                            setDims({
                              ...dimensions,
                              width: e.target.value,
                            })
                          }
                        />
                        <Input
                          placeholder='0'
                          suffix='m'
                          type='number'
                          className={`text-center !border-l-0 !rounded-l-none focus:!shadow-none
                         group-focus-within:!border-(--input-color)
                         group-hover:!border-(--input-color) ${
                           FormState.errors["category.dimensions_height"]
                             ? "!border-error"
                             : ""
                         }`}
                          value={dimensions.height}
                          onChange={(e) =>
                            setDims({
                              ...dimensions,
                              height: e.target.value,
                            })
                          }
                        />
                      </div>
                      {((FormState.errors[
                        "category.dimensions_length"
                      ] as string) ||
                        (FormState.errors[
                          "category.dimensions_height"
                        ] as string) ||
                        (FormState.errors[
                          "category.dimensions_width"
                        ] as string)) && (
                        <div className='-mt-5 text-error text-xs font-medium leading-[1.66] pt-1'>
                          {(FormState.errors[
                            "category.dimensions_length"
                          ] as string) ||
                            (FormState.errors[
                              "category.dimensions_height"
                            ] as string) ||
                            (FormState.errors[
                              "category.dimensions_width"
                            ] as string)}
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div className='text-base font-bold leading-7'>
                  Associated services
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-3'>
                  <Checkbox
                    label={
                      <div className='flex place-items-center gap-3 text-sm capitalize'>
                        <IoShieldCheckmark className='h-4 w-4' />
                        insurance
                      </div>
                    }
                    size='sm'
                    labelClassName='border border-base-200 p-2 bg-base-100 shadow rounded-full'
                    checked={associated.is_insurance}
                    onClick={() =>
                      setAssociated({
                        ...associated,
                        is_insurance: !associated.is_insurance,
                      })
                    }
                  />
                  <Checkbox
                    label={
                      <div className='flex place-items-center gap-3 text-sm capitalize'>
                        <IconCustomsClearance className='h-4 w-4' />
                        customs clearance
                      </div>
                    }
                    size='sm'
                    labelClassName='border border-base-200 p-2 bg-base-100 shadow rounded-full'
                    checked={associated.is_customs_clearance}
                    onClick={() =>
                      setAssociated({
                        ...associated,
                        is_customs_clearance: !associated.is_customs_clearance,
                      })
                    }
                  />
                  <Checkbox
                    label={
                      <div className='flex place-items-center gap-3 text-sm capitalize'>
                        <IoDocumentText className='h-4 w-4' />
                        Certification
                      </div>
                    }
                    size='sm'
                    labelClassName='border border-base-200 p-2 bg-base-100 shadow rounded-full'
                    checked={associated.is_certification}
                    onClick={() =>
                      setAssociated({
                        ...associated,
                        is_certification: !associated.is_certification,
                      })
                    }
                  />
                  <Checkbox
                    label={
                      <div className='flex text-sm place-items-center gap-3 capitalize'>
                        <HiDocumentCheck className='h-4 w-4' />
                        inspection service
                      </div>
                    }
                    size='sm'
                    labelClassName='border border-base-200 p-2 bg-base-100 shadow rounded-full'
                    checked={associated.is_inspection_services}
                    onClick={() =>
                      setAssociated({
                        ...associated,
                        is_inspection_services:
                          !associated.is_inspection_services,
                      })
                    }
                  />
                </div>

                {associated.is_insurance && (
                  <Input
                    required
                    label='inscurance amount'
                    type='currency'
                    value={associated.inscurance_amount}
                    onChange={(e) =>
                      setAssociated({
                        ...associated,
                        inscurance_amount: Number(e.target.value),
                      })
                    }
                    error={
                      FormState.errors[
                        "associated_services.inscurance_amount"
                      ] as string
                    }
                  />
                )}

                <Input
                  label='Additional information'
                  type='textarea'
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <div className='mb-5 flex space-y-5 flex-col'>
                <div className='flex space-y-5 flex-col'>
                  <div className='text-base font-bold leading-7'>
                    Request details
                  </div>
                  <RadioButtons
                    options={serviceOptions}
                    value={serviceOpt}
                    onChange={(v) => {
                      setOpt(v);
                      setSvc(null);
                      setCont(null);
                      setVD([]);
                      setBU(false);
                      setFreight(null);
                    }}
                    className='!grid grid-cols-3 lg:grid-cols-3'
                    activeClassName='!border-primary !text-primary !font-semibold'
                    itemClassName={`!text-sm !rounded !font-normal gap-3 ${
                      FormState.errors?.service_id && serviceOpt === ""
                        ? "!text-error !border-error"
                        : ""
                    }`}
                  />

                  {(FormState.errors?.service_id as string) &&
                    serviceOpt === "" && (
                      <div className='-mt-5 text-error text-xs font-medium leading-[1.66] pt-1'>
                        {FormState.errors?.service_id as string}
                      </div>
                    )}

                  {serviceOpt !== "" && (
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-3 mb-2'>
                      <RemoteDropdown<ServiceType>
                        required
                        prefix={<IconSearch className='h-5 w-5' />}
                        label='service'
                        placeholder='select or search from dropdown'
                        value={service}
                        onChange={(v) => {
                          setSvc(v);
                          setCont(null);
                        }}
                        onClear={() => setSvc(null)}
                        getLabel={(item) => item?.name ?? ""}
                        renderItem={(item) => (
                          <div
                            className={clsx(
                              "flex place-items-center place-content-between"
                            )}
                          >
                            {item?.name}
                          </div>
                        )}
                        fetchData={fetchDataServices}
                        hook={servicesTypeResult}
                        error={FormState.errors?.service_id as string}
                      />

                      {variantData?.length > 0 && (
                        <RemoteDropdown<ServiceType>
                          prefix={<IconSearch className='h-5 w-5' />}
                          label='Container Type'
                          placeholder='select or search from dropdown'
                          value={container}
                          onChange={setCont}
                          onClear={() => setCont(null)}
                          getLabel={(item) => item?.name ?? ""}
                          renderItem={(item) => (
                            <div
                              className={clsx(
                                "flex place-items-center place-content-between"
                              )}
                            >
                              {item?.name}
                            </div>
                          )}
                          fetchData={fetchDataServiceDetail}
                          hook={servicesVariantResult}
                          error={FormState.errors?.service_id as string}
                        />
                      )}

                      {service &&
                        (variantData?.length === 0 || variantData === null) && (
                          <Checkbox
                            size='sm'
                            label='By units'
                            labelClassName='lg:mt-7'
                            checked={byUnit}
                            onClick={() => setBU(!byUnit)}
                          />
                        )}
                    </div>
                  )}
                  <div className='grid grid-cols-1 lg:grid-cols-2 gap-3 mb-2'>
                    {isFieldVisible(
                      "weight",
                      serviceOpt,
                      service?.name,
                      byUnit
                    ) && (
                      <Input
                        required
                        label='Weight'
                        placeholder='0'
                        suffix='kg'
                        type='number'
                        value={shipInfo.weight}
                        onChange={(e) =>
                          setSI({
                            ...shipInfo,
                            weight: e.target.value,
                          })
                        }
                        error={
                          FormState.errors["shipping_info.weight"] as string
                        }
                      />
                    )}

                    {isFieldVisible(
                      "container_quantity",
                      serviceOpt,
                      service?.name,
                      byUnit
                    ) && (
                      <Input
                        required
                        label='Container Quantity'
                        placeholder='0'
                        type='number'
                        value={shipInfo.container_quantity}
                        onChange={(e) =>
                          setSI({
                            ...shipInfo,
                            container_quantity: e.target.value,
                          })
                        }
                        error={
                          FormState.errors[
                            "shipping_info.container_quantity"
                          ] as string
                        }
                      />
                    )}

                    {isFieldVisible(
                      "quantity_of_truck",
                      serviceOpt,
                      service?.name,
                      byUnit
                    ) && (
                      <Input
                        required
                        label='Quantity of Truck'
                        placeholder='0'
                        type='number'
                        value={shipInfo.quantity_of_truck}
                        onChange={(e) =>
                          setSI({
                            ...shipInfo,
                            quantity_of_truck: e.target.value,
                          })
                        }
                        error={
                          FormState.errors[
                            "shipping_info.quantity_of_truck"
                          ] as string
                        }
                      />
                    )}

                    {isFieldVisible(
                      "volume",
                      serviceOpt,
                      service?.name,
                      byUnit
                    ) && (
                      <Input
                        required
                        label='Volume'
                        placeholder='0'
                        type='number'
                        value={shipInfo.volume}
                        onChange={(e) =>
                          setSI({
                            ...shipInfo,
                            volume: e.target.value,
                          })
                        }
                        error={
                          FormState.errors["shipping_info.volume"] as string
                        }
                      />
                    )}
                  </div>

                  {byUnit === true && (
                    <div>
                      {items?.map((item, i) => (
                        <div
                          key={i}
                          className='grid grid-cols-[repeat(2,minmax(0,1fr))_auto] lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-3 mb-2 pb-2'
                        >
                          <div className='col-span-3 lg:col-span-2 group'>
                            <div className='flex items-end group'>
                              <Input
                                label='dimension'
                                placeholder='0'
                                type='number'
                                className={`text-center !border-r-0 !rounded-r-none focus:!shadow-none
                         group-focus-within:!border-(--input-color)
                         group-hover:!border-(--input-color) ${
                           FormState.errors[`items.${i}.length`]
                             ? "!border-error"
                             : ""
                         }`}
                                step={0.1}
                                suffix={
                                  <span className='text-base-content/50'>
                                    &times;
                                  </span>
                                }
                                value={item.length}
                                onChange={(e) =>
                                  updateItem(i, "length", e.target.value)
                                }
                              />
                              <Input
                                placeholder='0'
                                type='number'
                                step={0.1}
                                suffix={
                                  <span className='text-base-content/50'>
                                    &times;
                                  </span>
                                }
                                className={`text-center !border-r-0 !border-l-0 !rounded-r-none !rounded-l-none
                         focus:!shadow-none
                         group-focus-within:!border-(--input-color)
                         group-hover:!border-(--input-color) ${
                           FormState.errors[`items.${i}.width`]
                             ? "!border-error"
                             : ""
                         }`}
                                value={item.width}
                                onChange={(e) =>
                                  updateItem(i, "width", e.target.value)
                                }
                              />
                              <Input
                                placeholder='0'
                                suffix={item.unit_dimension}
                                type='number'
                                className={`text-center !border-l-0 !rounded-l-none focus:!shadow-none
                         group-focus-within:!border-(--input-color)
                         group-hover:!border-(--input-color) ${
                           FormState.errors[`items.${i}.height`]
                             ? "!border-error"
                             : ""
                         }`}
                                value={item.height}
                                onChange={(e) =>
                                  updateItem(i, "height", e.target.value)
                                }
                              />
                            </div>
                            {((FormState.errors[
                              `items.${i}.height`
                            ] as string) ||
                              (FormState.errors[
                                `items.${i}.length`
                              ] as string) ||
                              (FormState.errors[
                                `items.${i}.width`
                              ] as string)) && (
                              <div className='text-error text-xs font-medium leading-[1.66] pt-1'>
                                {(FormState.errors[
                                  `items.${i}.length`
                                ] as string) ||
                                  (FormState.errors[
                                    `items.${i}.width`
                                  ] as string) ||
                                  (FormState.errors[
                                    `items.${i}.height`
                                  ] as string)}
                              </div>
                            )}
                          </div>

                          <Input
                            label='quantity'
                            placeholder='0'
                            type='number'
                            value={item.quantity}
                            onChange={(e) =>
                              updateItem(i, "quantity", e.target.value)
                            }
                            error={
                              FormState.errors[`items.${i}.quantity`] as string
                            }
                          />
                          <Input
                            label='weight'
                            placeholder='0'
                            suffix={item.unit_weight}
                            type='number'
                            step={0.1}
                            value={item.weight}
                            onChange={(e) =>
                              updateItem(i, "weight", e.target.value)
                            }
                            error={
                              FormState.errors[`items.${i}.weight`] as string
                            }
                          />

                          {/* tombol hapus */}
                          <Button
                            onClick={() => removeItem(i)}
                            styleType='link'
                            className='self-center !text-error !p-0 mt-6'
                          >
                            <FaTrashAlt className='h-4 w-4' />
                          </Button>
                        </div>
                      ))}

                      <Button
                        onClick={addItem}
                        styleType='soft'
                        variant='secondary'
                        size='sm'
                      >
                        + Add Item
                      </Button>
                    </div>
                  )}

                  <div className='grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3'>
                    <DatePicker
                      required
                      label='shipping at'
                      mode='single'
                      prefix={
                        <IoCalendarOutline className='h-5 w-5 text-base-content' />
                      }
                      suffix=''
                      value={shippingAt || undefined}
                      onChange={(date) => setShippingAt(date as Dayjs)}
                      placeholder=''
                      disablePast
                      className='flex-1'
                      error={FormState.errors?.shipping_at as string}
                    />

                    <DatePicker
                      required
                      label='Expired At'
                      mode='single'
                      prefix={
                        <IoCalendarOutline className='h-5 w-5 text-base-content' />
                      }
                      suffix=''
                      value={expiredAt || undefined}
                      onChange={(date) => setExpiredAt(date as Dayjs)}
                      placeholder=''
                      disablePast
                      className='flex-1'
                      error={FormState.errors?.expired_at as string}
                    />

                    <AreaOptions
                      required
                      label='From'
                      placeholder='Pickup Point'
                      value={origin}
                      onChange={setOrigin}
                      prefix={<IconDot className='h-5 w-5 text-info' />}
                      type={areaType}
                      error={FormState.errors?.origin_id as string}
                    />

                    <AreaOptions
                      required
                      label='To'
                      placeholder='Drop Point'
                      value={destination}
                      onChange={setDestination}
                      prefix={<IconLocation className='h-5 w-5 text-accent' />}
                      type={areaType}
                      error={FormState.errors?.destination_id as string}
                    />

                    {isFieldVisible(
                      "freight_terms_id",
                      serviceOpt,
                      service?.name,
                      byUnit
                    ) && (
                      <RemoteDropdown<FreightTerm>
                        prefix={<IconSearch className='h-5 w-5' />}
                        label={`freight terms (${freightLabel})`}
                        placeholder='select or search from dropdown'
                        value={freight}
                        onChange={setFreight}
                        onClear={() => {
                          setFreight(null);
                        }}
                        getLabel={(item) =>
                          `${item?.code} - ${item?.description}`
                        }
                        renderItem={(item) => (
                          <div className={clsx("flex place-items-center")}>
                            {item?.code} - {item?.description}
                          </div>
                        )}
                        fetchData={fetchDataFreight}
                        hook={getOrderFreightTermsResult}
                        error={FormState.errors?.freight_terms_id as string}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='mb-5 flex flex-col border-t border-base-300 pt-5 gap-5 lg:gap-0'>
            <span className='text-sm leading-5'>
              By submitting the form, you agree to our{" "}
              <span
                onClick={() => window.open("/privacy-policy", "_blank")}
                className='cursor-pointer underline font-semibold'
              >
                Terms of service and Privacy Policy
              </span>
              .
            </span>
            <Button
              className='self-end rounded-md btn-block lg:btn-wide'
              variant='primary'
              onClick={handleSubmit}
              isLoading={createOrderRequestResult?.isLoading}
            >
              Submit
            </Button>
          </div>
        </div>
      </Page.Body>
    </Page>
  );
};
export default CreateScreen;
