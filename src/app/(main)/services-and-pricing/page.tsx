import OrderFormWrapper from '@/components/packagesAndService/OrderFormWrapper';
import RealEstateBanner from '@/components/packagesAndService/banner';

interface PageProps {
    searchParams: { step?: string };
}

const ServicesPage = ({ searchParams }: PageProps) => {
    const step = parseInt(searchParams.step || '1', 10);

    return (
        <div>
            {/* <RealEstateBanner />
            <OrderFormWrapper step={step} /> */}
            Service And Pricing
        </div>
    );
};

export default ServicesPage;
