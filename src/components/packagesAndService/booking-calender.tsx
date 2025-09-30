import { StepProps } from "@/types/order-types";

interface BookingCalendarProps extends StepProps {
  setValidator?: (fn: () => Promise<boolean>) => void;
}

export default function BookingCalendar({ formik, setValidator }: BookingCalendarProps) {
  const availableTimes = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM"
  ];

  const convertTo24Hour = (time12h: string) => {
    const [time, modifier] = time12h.split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (modifier === "PM" && hours < 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  };

  const validateAndBook = async () => {
    const { serviceDate, serviceTime } = formik.values;

    if (!serviceDate || !serviceTime) {
      return false;
    }

    const res = await fetch("/api/calendar/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: serviceDate,
        time: convertTo24Hour(serviceTime),
      }),
    });

    return res.ok;
  };

  // Register validation function in parent
  setValidator?.(() => validateAndBook());

  return (
    <div className="grid md:grid-cols-3 gap-6 w-full text-black">
      <div className="col-span-1">
        <label className="block font-medium text-sm mb-2">Select Date</label>
        <input
          type="date"
          className="border p-2 rounded w-full"
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => {
            formik.setFieldValue("serviceDate", e.target.value);
            formik.setFieldValue("serviceTime", "");
          }}
        />
      </div>

      <div className="col-span-1">
        <label className="block font-medium text-sm mb-2">Select Time</label>
        <div className="flex flex-col gap-2">
          {availableTimes.map((time) => (
            <button
              key={time}
              type="button"
              onClick={() => formik.setFieldValue("serviceTime", time)}
              className={`border rounded p-2 text-left ${
                formik.values.serviceTime === time ? "bg-[#265A58] text-black" : "bg-white"
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <div className="col-span-1 border p-4 rounded text-sm">
        <h3 className="font-bold mb-2">Summary</h3>
        <p>Date: {formik.values.serviceDate || "Not selected"}</p>
        <p>Time: {formik.values.serviceTime || "Not selected"}</p>
      </div>
    </div>
  );
}
