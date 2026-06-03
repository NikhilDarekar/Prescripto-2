import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();

  const {
    doctors,
    currencySymbol,
    backendUrl,
    token,
    getDoctorsData,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  // =========================
  // GET DOCTOR INFO
  // =========================
  useEffect(() => {
    const found = doctors.find((doc) => doc._id === docId);
    setDocInfo(found);
  }, [doctors, docId]);

  // =========================
  // GENERATE SLOTS
  // =========================
  useEffect(() => {
    if (!docInfo) return;

    const getSlots = () => {
      let today = new Date();
      let slots = [];

      for (let i = 0; i < 7; i++) {
        let currentDate = new Date(today);

        currentDate.setDate(today.getDate() + i);

        let endTime = new Date(today);

        endTime.setDate(today.getDate() + i);
        endTime.setHours(21, 0, 0, 0);

        // Today's slots
        if (today.getDate() === currentDate.getDate()) {
          currentDate.setHours(
            currentDate.getHours() > 10
              ? currentDate.getHours() + 1
              : 10
          );

          currentDate.setMinutes(
            currentDate.getMinutes() > 30 ? 30 : 0
          );
        } else {
          // Future days
          currentDate.setHours(10);
          currentDate.setMinutes(0);
        }

        let timeSlots = [];

        while (currentDate < endTime) {
          let formattedTime = currentDate.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          let day = currentDate.getDate();
          let month = currentDate.getMonth() + 1;
          let year = currentDate.getFullYear();

          const slotDate = `${day}_${month}_${year}`;

          const isBooked =
            docInfo?.slots_booked?.[slotDate]?.includes(
              formattedTime
            );

          if (!isBooked) {
            timeSlots.push({
              datetime: new Date(currentDate),
              time: formattedTime,
            });
          }

          currentDate.setMinutes(currentDate.getMinutes() + 30);
        }

        slots.push(timeSlots);
      }

      setDocSlots(slots);
    };

    getSlots();
  }, [docInfo]);

  // =========================
  // BOOK APPOINTMENT
  // =========================
  const bookAppointment = async () => {
    try {
      // Check login
      if (!token) {
        toast.warn("Login to book appointment");
        return navigate("/login");
      }

      // Check slot selected
      if (!slotTime) {
        toast.warn("Please select a time slot");
        return;
      }

      // Check slots exist
      if (!docSlots[slotIndex]?.length) {
        toast.error("No slots available");
        return;
      }

      const date = docSlots[slotIndex][0].datetime;

      const slotDate = `${date.getDate()}_${
        date.getMonth() + 1
      }_${date.getFullYear()}`;

      console.log("TOKEN:", token);

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        {
          docId,
          slotDate,
          slotTime,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success(data.message);

        getDoctorsData();

        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || error.message
      );
    }
  };

  // =========================
  // UI
  // =========================
  return (
    docInfo && (
      <div>
        {/* Doctor Info */}
        <div className="flex flex-col sm:flex-row gap-4">
          <img
            src={docInfo.image}
            className="w-72 rounded-lg"
            alt=""
          />

          <div className="border border-gray-300 rounded-lg p-6 flex-1">
            <h2 className="text-2xl font-medium">
              {docInfo.name}
            </h2>

            <p className="text-gray-500 mt-1">
              {docInfo.degree} - {docInfo.speciality}
            </p>

            <p className="mt-4 text-gray-600">
              {docInfo.about}
            </p>

            <p className="mt-4 font-medium">
              Appointment Fee: {currencySymbol}
              {docInfo.fees}
            </p>
          </div>
        </div>

        {/* Booking Slots */}
        <div className="sm:ml-72 sm:pl-4 mt-8 font-medium text-gray-700">
          <p>Booking Slots</p>

          {/* Days */}
          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {docSlots.length &&
              docSlots.map((item, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setSlotIndex(index);
                    setSlotTime("");
                  }}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                    slotIndex === index
                      ? "bg-primary text-white"
                      : "border border-gray-200"
                  }`}
                >
                  <p>
                    {item[0] &&
                      daysOfWeek[
                        item[0].datetime.getDay()
                      ]}
                  </p>

                  <p>
                    {item[0] &&
                      item[0].datetime.getDate()}
                  </p>
                </div>
              ))}
          </div>

          {/* Time Slots */}
          <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
            {docSlots.length &&
              docSlots[slotIndex]?.map((item, index) => (
                <p
                  key={index}
                  onClick={() => setSlotTime(item.time)}
                  className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${
                    item.time === slotTime
                      ? "bg-primary text-white"
                      : "text-gray-400 border border-gray-300"
                  }`}
                >
                  {item.time.toLowerCase()}
                </p>
              ))}
          </div>

          {/* Button */}
          <button
            onClick={bookAppointment}
            className="bg-primary text-white text-sm font-light px-14 py-3 rounded-full my-6"
          >
            Book Appointment
          </button>
        </div>

        {/* Related Doctors */}
        <RelatedDoctors
          docId={docId}
          speciality={docInfo.speciality}
        />
      </div>
    )
  );
};

export default Appointment;