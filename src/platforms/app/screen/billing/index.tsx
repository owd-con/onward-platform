import useTable from "@/services/table/hooks";
import { Page } from "../../components/layout";
import { useEffect, useMemo } from "react";
import createReceivableConfig from "./component/config.receivable";
import createPayableConfig from "./component/config.payable";
import { useCompany } from "@/services/company/hooks";
import { useInvoice } from "@/services/invoice/hooks";
import CountCard from "../../components/countCard";
import { FaCashRegister, FaReceipt, FaWallet } from "react-icons/fa";
import { currencyFormat } from "@/utils/common";

const BillingScreen = () => {
  const { getCompaniesMe, getCompaniesMeResult } = useCompany();

  const { getInvoicePayableWallet, getInvoicePayableWalletResult } =
    useInvoice();

  useEffect(() => {
    getCompaniesMe();
  }, []);

  useEffect(() => {
    getInvoicePayableWallet();
  }, []);

  const wallet = getInvoicePayableWalletResult?.data?.data;

  const stats = [
    {
      icon: <FaWallet size={30} className="text-base-content/80" />,
      title: "Total Payable",
      count: wallet?.total_payable ?? 0,
    },
    {
      icon: <FaCashRegister size={30} className="text-base-content/80" />,
      title: "Total Charges",
      count: currencyFormat(wallet?.total_charges ?? 0, true, "IDR"),
    },
    {
      icon: <FaReceipt size={30} className="text-base-content/80" />,
      title: "Total Paid",
      count: currencyFormat(wallet?.total_paid ?? 0, true, "IDR"),
    },
  ];

  // tentukan type company
  const companyType = getCompaniesMeResult?.data?.data?.type;

  // pilih config berdasarkan type
  const tableConfig = useMemo(() => {
    if (!companyType) return null;

    if (companyType === "shipper") {
      return createReceivableConfig({
        onReload: () => Table.boot(),
      });
    }

    if (companyType === "carrier") {
      return createPayableConfig({
        onReload: () => Table.boot(),
      });
    }

    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [companyType]);

  // pilih nama table sesuai type
  const Table = useTable(
    companyType === "shipper" ? "billing_shipper" : "billing_payable",
    tableConfig
  );

  // kalau belum ada data type, jangan render apa²
  if (!companyType || !tableConfig) {
    return (
      <Page>
        <Page.Header title="Billing & Payments" />
        <Page.Body>
          <div className="flex justify-center items-center h-full">
            Loading...
          </div>
        </Page.Body>
      </Page>
    );
  }

  return (
    <Page className="h-full flex flex-col min-h-0 ">
      <Page.Header
        title="Billing & Payments"
        action={<Table.Tools downloadable />}
      />
      <Page.Body>
        <div className="grid grid-cols-1 lg:grid-cols-3 w-full gap-2 lg:gap-5 mb-5">
          {stats.map((s, i) => {
            return (
              <CountCard
                key={i}
                icon={s.icon}
                title={s.title}
                count={s.count}
              />
            );
          })}
        </div>

        <div className="bg-base-100 rounded-xl shadow-sm w-full">
          <Table.Render />
          <Table.Pagination />
        </div>
      </Page.Body>
    </Page>
  );
};
export default BillingScreen;
