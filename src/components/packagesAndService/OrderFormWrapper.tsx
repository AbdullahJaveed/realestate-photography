'use client';

import OrderForm from "./orderForm";


const OrderFormWrapper = ({ step }: { step: number }) => {
  return <OrderForm step={step} />;
};

export default OrderFormWrapper;
