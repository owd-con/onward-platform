/* eslint-disable @typescript-eslint/no-explicit-any */
import type { OrderRequest } from "@/services/types";
import { currencyFormat, dateFormat } from "@/utils/common";

type Map = {
  title: string;
  field: any;
};

function getServiceNameRule(data: OrderRequest, target: string): boolean {
  const parentName = data?.service?.parent?.name;
  const serviceName = data?.service?.name;

  // Kalau parentName match → true
  if (parentName === target) return true;

  // Kalau parentName nggak match, cek serviceName
  return serviceName === target;
}

export const fieldTypeDetail = (data: OrderRequest) => {
  const serviceOpt = data?.service?.mode || ""; // SEA / ROAD / AIR

  const base: Map[] = [
    {
      title: "Shipping Dates",
      field: dateFormat(data.shipping_date, "DD MMM YYYY"),
    },
    { title: "Delivery", field: data?.delivery_type },
    {
      title: "Service",
      field:
        data?.service?.parent?.alias_name === "Shipping"
          ? data?.service?.alias_name
          : data?.service?.parent?.alias_name,
    },
  ];

  // --- All Transport ---
  if (getServiceNameRule(data, "All Transport")) {
    base.push(
      { title: "Volume", field: data?.volume },
      { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
    );
  }

  // --- SEA ---
  if (serviceOpt === "SEA") {
    if (getServiceNameRule(data, "Full Container Load")) {
      base.push(
        { title: "Container Type", field: data?.service?.name },
        {
          title: "Lots",
          field: `${data?.container_quantity} Lots`,
        },
        {
          title: "Total Weight",
          field: `${currencyFormat(data?.weight, false)} Kg`,
        }
      );
    }
    if (getServiceNameRule(data, "Less Container Load")) {
      base.push(
        { title: "Volume", field: data?.volume },
        {
          title: "Total Weight",
          field: `${currencyFormat(data?.weight, false)} Kg`,
        }
      );
    }
  }

  // --- ROAD ---
  if (serviceOpt === "ROAD") {
    if (getServiceNameRule(data, "Full Container Load")) {
      base.push(
        { title: "Container Type", field: data?.service?.name },
        {
          title: "Lots",
          field: `${data?.container_quantity} Lots`,
        },
        {
          title: "Total Weight",
          field: `${currencyFormat(data?.weight, false)} Kg`,
        }
      );
    }
    if (getServiceNameRule(data, "Full Truck Load")) {
      base.push(
        { title: "Truck Type", field: data?.service?.name },
        { title: "Truck Qty", field: data?.quantity_of_truck },
        {
          title: "Total Weight",
          field: `${currencyFormat(data?.weight, false)} Kg`,
        }
      );
    }
    if (getServiceNameRule(data, "Less Truck Load")) {
      base.push(
        { title: "Volume", field: data?.volume },
        {
          title: "Total Weight",
          field: `${currencyFormat(data?.weight, false)} Kg`,
        }
      );
    }
  }

  // --- AIR ---
  if (serviceOpt === "AIR") {
    if (getServiceNameRule(data, "Standard Cargo")) {
      base.push(
        { title: "Volume", field: data?.volume },
        {
          title: "Total Weight",
          field: `${currencyFormat(data?.weight, false)} Kg`,
        }
      );
    }
    if (getServiceNameRule(data, "ULD Container")) {
      base.push(
        { title: "Container Type", field: data?.service?.name },
        { title: "Container Qty", field: data?.container_quantity },
        {
          title: "Total Weight",
          field: `${currencyFormat(data?.weight, false)} Kg`,
        }
      );
    }
  }

  base.push({ title: "Request Note", field: data?.note });

  return base;
};

export const fieldCargo = (data: OrderRequest) => {
  const base: Map[] = [
    {
      title: "HS Code",
      field: data?.category?.hs_code,
    },
    { title: "HS Category", field: data?.category?.name_en },
    {
      title: "Category",
      field: data.type_category,
    },
  ];

  if (data.type_category === "hazardous") {
    base.push(
      {
        title: "IMO Class",
        field: data.type_category_detail?.imo_class?.replaceAll("_", " "),
      },
      {
        title: "UN Number",
        field: data.type_category_detail?.un_number,
      }
    );
  }

  if (data.type_category === "perishable") {
    base.push(
      {
        title: "Temperature Regime",
        field: `${data.type_category_detail?.temperature_regime ?? "-"} °C`,
      },
      {
        title: "Humidity",
        field: `${data.type_category_detail?.humidity ?? "-"} %`,
      }
    );
  }

  if (data.type_category === "oversized") {
    base.push(
      {
        title: "Height",
        field: `${data.type_category_detail?.dimensions_height ?? "-"} m`,
      },
      {
        title: "Length",
        field: `${data.type_category_detail?.dimensions_length ?? "-"} m`,
      },
      {
        title: "Width",
        field: `${data.type_category_detail?.dimensions_width ?? "-"} m`,
      }
    );
  }

  return base;
};
