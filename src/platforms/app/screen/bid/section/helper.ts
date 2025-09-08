/* eslint-disable @typescript-eslint/no-explicit-any */
import type { OrderRequest } from "@/services/types";
import { currencyFormat } from "@/utils/common";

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

export const fieldType = (data: OrderRequest) => {
  const serviceOpt = data?.service?.mode || ""; // SEA / ROAD / AIR

  const base: Map[] = [
    { title: "Request ID", field: data?.code },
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
        { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
      );
    }
    if (getServiceNameRule(data, "Less Container Load")) {
      base.push(
        { title: "Volume", field: data?.volume },
        { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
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
        { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
      );
    }
    if (getServiceNameRule(data, "Full Truck Load")) {
      base.push(
        { title: "Truck Type", field: data?.service?.name },
        { title: "Truck Qty", field: data?.quantity_of_truck },
        { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
      );
    }
    if (getServiceNameRule(data, "Less Truck Load")) {
      base.push(
        { title: "Volume", field: data?.volume },
        { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
      );
    }
  }

  // --- AIR ---
  if (serviceOpt === "AIR") {
    if (getServiceNameRule(data, "Standard Cargo")) {
      base.push(
        { title: "Volume", field: data?.volume },
        { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
      );
    }
    if (getServiceNameRule(data, "ULD Container")) {
      base.push(
        { title: "Container Type", field: data?.service?.name },
        { title: "Container Qty", field: data?.container_quantity },
        { title: "Weight", field: `${currencyFormat(data?.weight, false)} Kg` }
      );
    }
  }

  return base;
};
