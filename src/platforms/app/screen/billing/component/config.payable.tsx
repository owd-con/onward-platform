/* eslint-disable @typescript-eslint/no-explicit-any */
import config from "@/services/table/const";
import { currencyFormat, dateFormat } from "@/utils/common";
import { statusBadge } from "@/platforms/app/components/utils";

const createTableConfig = ({
  onReload,
  filter = {
    order_by: "-created_at",
  },
}: {
  onReload: () => void;
  filter?: Record<string, unknown>;
}) => ({
  ...config,
  url: "/invoice/payable",
  filter,
  onReload, // 👈 sekarang config support onReload
  columns: {
    code: {
      alias: "created_at",
      title: "Code",
      sortable: true,
      headerClass: "text-xs",
      component: (row: { id: string; code: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize cursor-pointer">
          <span className="font-semibold">{row?.code || "-"}</span>
        </div>
      ),
    },
    order: {
      alias: "orders.code",
      title: "Order",
      sortable: true,
      headerClass: "text-xs",
      component: (row: { orders: any }) => (
        <div className="text-xs font-normal tracking-wide capitalize cursor-pointer">
          <span className="font-semibold">{row?.orders?.code || "-"}</span>
        </div>
      ),
    },
    schedule_date: {
      title: "Invoice Date",
      sortable: true,
      headerClass: "text-xs",
      component: (row: { schedule_date: any }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {dateFormat(row?.schedule_date, "DD/MM/YYYY")}
        </div>
      ),
    },
    due_date: {
      title: "Due Date",
      sortable: true,
      headerClass: "text-xs",
      component: (row: { due_date: any }) => (
        <div className="text-xs font-normal tracking-wide capitalize">
          {dateFormat(row?.due_date, "DD/MM/YYYY")}
        </div>
      ),
    },
    total_charges: {
      title: "Total Charges",
      sortable: false,
      headerClass: "text-right text-xs",
      component: (row: { total_charges: number }) => (
        <div className="text-xs text-right font-normal tracking-wide capitalize">
          {currencyFormat(row?.total_charges)}
        </div>
      ),
    },
    reaming_invoice: {
      title: "Remaining Amount",
      sortable: false,
      headerClass: "text-right text-xs",
      component: (row: { total_charges: number; total_paid: number }) => (
        <div className="text-xs text-right font-normal tracking-wide capitalize">
          {currencyFormat(row?.total_charges - row?.total_paid)}
        </div>
      ),
    },
    document_status: {
      title: "Status",
      sortable: true,
      headerClass: "text-center text-xs",
      class: "text-center text-xs",
      component: (row: { document_status: string }) => (
        <div className="text-xs flex justify-center capitalize">
          {statusBadge(row?.document_status)}
        </div>
      ),
    },
    payment_status: {
      title: "Payment",
      sortable: true,
      headerClass: "text-center text-xs",
      class: "text-center text-xs",
      component: (row: { payment_status: string }) => (
        <div className="text-xs flex justify-center capitalize">
          {statusBadge(row?.payment_status)}
        </div>
      ),
    },
    created_at: {
      title: "Created At",
      sortable: true,
      headerClass: "text-xs",
      component: (row: { created_at: string; created_by: string }) => (
        <div className="text-xs font-normal tracking-wide capitalize flex flex-col">
          <span className="font-semibold">{row?.created_by}</span>
          <span>{dateFormat(row?.created_at)}</span>
        </div>
      ),
    },
  },
});

export default createTableConfig;
