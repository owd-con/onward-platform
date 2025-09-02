import useTable from "@/services/table/hooks";
import { Page } from "../../components/layout";
import { useEffect, useMemo } from "react";
import createReceivableConfig from './component/config.receivable';
import createPayableConfig from './component/config.payable';
import { useCompany } from "@/services/company/hooks";

const BillingScreen = () => {
 const {getCompaniesMe, getCompaniesMeResult} = useCompany();

  useEffect(() => {
    getCompaniesMe();
  }, []);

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
          <div className="flex justify-center items-center h-full">Loading...</div>
        </Page.Body>
      </Page>
    );
  }

  return (
    <Page className="h-full flex flex-col min-h-0">
      <Page.Header title="Billing & Payments">
        <div className="w-sm justify-self-end">
          <Table.Tools downloadable />
        </div>
      </Page.Header>
      <Page.Body>
        <div className="card bg-base-100 card-border border-base-300 w-full">
          <Table.Render />
          <Table.Pagination />
        </div>
      </Page.Body>
    </Page>
  );
};
export default BillingScreen;
