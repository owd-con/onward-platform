import { useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { FaExclamationCircle } from "react-icons/fa";
import { IconSearch } from "@/assets/icons";

import type { RootState } from "@/services/store";

import { Button, Modal } from "@/components";
import RemoteDropdown from "@/platforms/landing/components/ui/remote-dropdown";

import { usePayment } from "@/services/payment/hooks";
import type { Bank } from "@/services/types";
import { currencyFormat } from "@/utils/common";


interface FormBankProps {
  data?: any;
  onClose: () => void;
  onSuccess?: () => void;
}

const FormBank = ({
  data,
  onClose,
}: FormBankProps) => {
  const navigate = useNavigate();

  const FormState = useSelector((state: RootState) => state.form);

  const { showPayment, showPaymentResult, getBank, getBankResult, payPayment, payPaymentResult } = usePayment();

  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);

  const [showToast, setShowToast] = useState<boolean>(false);
  const [payment, setPayment] = useState<any>(null);

  const copyValue = (v: string) => {
    navigator.clipboard.writeText(v);

    setShowToast(true);

    window.setTimeout(() => {
        setShowToast(false);
    }, 2000);
  }

  const onSubmit = () => {
    const payload = {
        bank_id: selectedBank?.id ??''
    }

    payPayment({ id: showPaymentResult?.data?.data?.id, payload });
  };

  useEffect(() => {
    showPayment(data?.id);
  }, []);

  useEffect(() => {
    if (payPaymentResult?.isSuccess || showPaymentResult?.isSuccess) {
        setPayment(payPaymentResult?.data?.data ?? showPaymentResult?.data?.data);
    }
  }, [payPaymentResult?.isSuccess, showPaymentResult?.isSuccess])

  const onBack = () => {
    onClose();
    navigate(`/a/orders`)
  }

  return (
    <Modal.Wrapper open onClose={onClose} closeOnOutsideClick={false}>
        {showToast &&(
            <div className="fixed top-4 right-4 z-50">
                <div className="alert alert-success shadow-lg">
                    <span>Copied!</span>
                </div>
            </div>
        )}
        {payment?.status === 'unpaid' ? (
            <>
                <Modal.Body>
                    <div className="text-lg text-primary font-bold mb-3">
                        Complete your payment
                    </div>
                    <div className="text-sm font-normal leading-5">
                        Choose your payment method to complete this request. After
                        payment, it will move to <b>Request History</b> and appear in your{" "}
                        <b>Orders</b>.
                    </div>
                    <div className="w-full">
                        <RemoteDropdown<Bank>
                            required
                            prefix={<IconSearch className="h-5 w-5" />}
                            label="bank options"
                            placeholder="select or search bank from dropdown"
                            value={selectedBank}
                            onChange={setSelectedBank}
                            onClear={() => {
                                setSelectedBank(null);
                            }}
                            getLabel={(item) => item.name ?? ''}
                            renderItem={(item) => (
                                <div className="flex place-items-center place-content-between">
                                    {item.name}
                                    <span className="text-base-content/50 capitalize">{item?.payment_type?.replace('_', ' ')}</span>
                                </div>
                            )}
                            fetchData={(page?: number, search?:string) => getBank({page, search})}
                            hook={getBankResult}
                            error={FormState.errors?.bank_id as string}
                        />
                    </div>
                </Modal.Body>
                <Modal.Footer className="flex-1">
                    <Button
                        className="flex-1 rounded-xl"
                        variant="success"
                        onClick={() => onSubmit()}
                        isLoading={payPaymentResult?.isLoading}
                    >
                        Yes
                    </Button>
                    <Button
                        className="flex-1 rounded-xl"
                        variant="success"
                        styleType="outline"
                        onClick={onClose}
                        disabled={payPaymentResult?.isLoading}
                    >
                        No
                    </Button>
                </Modal.Footer>
            </>
        ): (
            <>
                <Modal.Body>
                    <div className="text-lg text-primary font-bold mb-3">
                        Payment Successful!
                    </div>
                    <div className="bg-base-300 border border-base-200 rounded-lg p-4">
                        {payment?.metadata?.url !== undefined ? (
                            <>
                                <div className="mb-3">
                                    <img src={payment?.metadata?.url} className="object-contain"/>
                                </div>
                                <div className="mb-3">
                                    <div className="text-sm font-semibold mb-1">Amount</div>
                                    <div className="text-sm text-gray-600">{currencyFormat(payment?.amount)}</div>
                                </div>
                            </>
                        ): (
                            <>
                                <div className="mb-3">
                                    <div className="text-sm font-semibold mb-1">{payment?.bank?.payment_type === 'manual_transfer' ? 'No. Rekening': 'Virtual Account'}</div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <img src={payment?.bank?.logo} alt={payment?.bank?.name} className="w-6 h-6 object-contain"/>
                                            <span className="text-gray-900 text-sm">{payment?.metadata?.va_number || payment?.metadata?.biller_code}</span>
                                        </div>
                                        <Button size="xs" styleType="ghost" onClick={() => copyValue(payment?.metadata?.va_number || payment?.metadata?.biller_code)}>
                                            <FaExclamationCircle className="w-4 h-4" />
                                            Copy
                                        </Button>
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <div className="text-sm font-semibold mb-1">Amount</div>
                                    <div className="text-sm text-gray-600">{currencyFormat(payment?.amount)}</div>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="text-sm font-normal leading-5 text-center mt-2">
                        <p>Your payment has been confirmed. The request is now archived in Request History and added to your Orders.</p>
                    </div>
                </Modal.Body>
                <Modal.Footer className="flex-1">
                    <Button
                        className="flex-1 rounded-xl"
                        variant="success"
                        onClick={() => onBack()}
                        isLoading={payPaymentResult?.isLoading}
                    >
                        Go to Orders
                    </Button>
                </Modal.Footer>
            </>
        )}
    </Modal.Wrapper>
  )
}

export default FormBank;