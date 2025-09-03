import { Modal } from "@/components";
import { useOrder } from "@/services/order/hooks";
import { useEffect, useState } from "react";

type PodImage = {
  id: string;
  order_id: string;
  route_id: string;
  image_url: string;
};

const PodImages = ({ orderId }: { orderId: string }) => {
  const { getOrderImages, getOrderImagesResult } = useOrder();
  const [active, setActive] = useState<PodImage | null>(null);

  useEffect(() => {
    if (orderId) getOrderImages({ id: orderId });
  }, [orderId]);

  const images: PodImage[] = getOrderImagesResult?.data?.data ?? [];

  if (getOrderImagesResult.isLoading) {
    return (
      <div className='flex items-center justify-center p-6'>
        <span className='ml-2'>Loading images…</span>
      </div>
    );
  }

  if (!images.length) {
    return (
      <div className='text-sm text-base-content/50 p-4'>
        No proof of delivery images uploaded yet.
      </div>
    );
  }

  return (
    <div className='max-h-28 overflow-x-auto flex gap-3 p-2 snap-x snap-mandatory'>
      {images.map((img) => (
        <div
          key={img.id}
          className='relative cursor-pointer group snap-start'
          onClick={() => setActive(img)}
        >
          <img
            src={img.image_url}
            alt='POD proof'
            className='w-20 h-20 object-cover rounded-lg border border-base-300'
          />
          <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs rounded-lg'>
            Zoom
          </div>
        </div>
      ))}

      {/* Zoom modal */}
      {active && (
        <Modal.Wrapper open onClose={() => setActive(null)} closeOnOutsideClick>
          <Modal.Body className='flex items-center justify-center bg-black p-4'>
            <img
              src={active.image_url}
              alt='Zoomed POD'
              className='max-h-[80vh] max-w-[90vw] object-contain rounded-lg shadow-xl'
            />
          </Modal.Body>
        </Modal.Wrapper>
      )}
    </div>
  );
};

export default PodImages;
