// import BookOnlineBanner from "@/components/schedule-your-service/banner";
// import ScheduleService from "@/components/schedule-your-service/book-your-time";


// const SchedultePage = () => {

//     return (
//         <div>
//             <BookOnlineBanner />
//             <ScheduleService />
//         </div>
//     );
// };

// export default SchedultePage;
import BookOnlineBanner from "@/components/schedule-your-service/banner";
import ScheduleService from "@/components/schedule-your-service/book-your-time";
import { FormikProps } from "formik";
import { FormValues } from "@/types/booking-type";

interface Props {
  formik: FormikProps<FormValues>;
  onAutoBook: () => Promise<boolean>;
  goToNextStep: () => void;
}

const SchedultePage = ({ formik, onAutoBook, goToNextStep }: Props) => {
  return (
    <div>
      <BookOnlineBanner />
      <ScheduleService
        formik={formik}
        onAutoBook={onAutoBook}
        goToNextStep={goToNextStep}
      />
    </div>
  );
};

export default SchedultePage;
