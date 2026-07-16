"use client";

import { useEffect, useState } from "react";

import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  IndianRupee,
  FileText,
  Loader2,
} from "lucide-react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface BookingFormProps {
  artistId: string;
  artistName: string;
  artistCategory?: string;
  artistCity?: string;
  artistPrice?: number;
}

interface BookingData {
  eventName: string;
  eventType: string;
  eventDate: string;
  eventTime: string;
  city: string;
  address: string;
  amount: string;
  guestCount: string;
  specialRequirements: string;
}

export default function BookingForm({
  artistId,
  artistName,
  artistCategory,
  artistCity,
  artistPrice,
}: BookingFormProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<BookingData>({
    eventName: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    city: artistCity || "",
    address: "",
    amount: artistPrice ? String(artistPrice) : "",
    guestCount: "",
    specialRequirements: "",
  });

  const [error, setError] = useState("");

  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");

    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";

    script.async = true;

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const eventTypes = [
    "Wedding",
    "Corporate Event",
    "Birthday Party",
    "Concert",
    "College Event",
    "Festival",
    "Private Event",
    "Other",
  ];
    function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }


  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (
      !formData.eventName ||
      !formData.eventType ||
      !formData.eventDate ||
      !formData.eventTime ||
      !formData.city ||
      !formData.address ||
      !formData.amount
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (!window.Razorpay) {
      setError(
        "Payment system is loading. Please try again."
      );
      return;
    }

    setLoading(true);

    try {
      // STEP 1: Create Booking

      const bookingResponse = await fetch(
        "/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            artistId,
            ...formData,
          }),
        }
      );


      const bookingData =
        await bookingResponse.json();


      if (!bookingResponse.ok) {
        throw new Error(
          bookingData.error ||
            "Failed to create booking."
        );
      }


      const bookingId =
        bookingData.booking.id;



      // STEP 2: Create Razorpay Order

      const orderResponse = await fetch(
        "/api/payment/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookingId,
          }),
        }
      );


      const orderData =
        await orderResponse.json();


      if (!orderResponse.ok) {
        throw new Error(
          orderData.error ||
            "Failed to create payment order."
        );
      }


      const {
        order,
        key,
      } = orderData;



      // STEP 3: Razorpay Checkout

      const options = {
        key,

        amount: order.amount,

        currency: order.currency,

        name: "Kalakar.com",

        description:
          `Booking for ${artistName}`,

        image: "/logo.png",

        order_id: order.id,


        handler: async (
          response: any
        ) => {
          try {

            const verifyResponse =
              await fetch(
                "/api/payment/verify",
                {
                  method: "POST",

                  headers: {
                    "Content-Type":
                      "application/json",
                  },

                  body: JSON.stringify({
                    bookingId,

                    razorpay_order_id:
                      response.razorpay_order_id,

                    razorpay_payment_id:
                      response.razorpay_payment_id,

                    razorpay_signature:
                      response.razorpay_signature,
                  }),
                }
              );


            const verifyData =
              await verifyResponse.json();


            if (!verifyResponse.ok) {
              throw new Error(
                verifyData.error ||
                  "Payment verification failed."
              );
            }


            setSuccess(true);


            setFormData({
              eventName: "",
              eventType: "",
              eventDate: "",
              eventTime: "",
              city: artistCity || "",
              address: "",
              amount: artistPrice
                ? String(artistPrice)
                : "",
              guestCount: "",
              specialRequirements: "",
            });


            window.location.href =
              "/payment/success";


          } catch (err) {

            setError(
              err instanceof Error
                ? err.message
                : "Payment verification failed."
            );

            setLoading(false);
          }
        },


        modal: {
          ondismiss: () => {

            setLoading(false);

            setError(
              "Payment was cancelled."
            );
          },
        },


        theme: {
          color: "#111827",
        },


        notes: {
          bookingId,
          artistId,
        },
      };


      const paymentObject =
        new window.Razorpay(options);



      paymentObject.on(
        "payment.failed",
        async function (
          response: any
        ) {

          console.error(response);


          try {

            await fetch(
              "/api/payment/failure",
              {
                method: "POST",

                headers: {
                  "Content-Type":
                    "application/json",
                },

                body: JSON.stringify({
                  bookingId,

                  razorpayOrderId:
                    order.id,

                  error:
                    response.error
                      ?.description ??
                    "Payment failed",
                }),
              }
            );


          } catch (err) {

            console.error(
              "Failed to update booking:",
              err
            );
          }


          setLoading(false);


          setError(
            response.error
              ?.description ??
              "Payment failed."
          );


          window.location.href =
            "/payment/failed";
        }
      );


      paymentObject.open();


    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );

      setLoading(false);
    }
  }
    return (
    <div className="mx-auto max-w-4xl px-4 py-10">

      {/* Header */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Book {artistName}
        </h1>

        <p className="mt-2 text-gray-600">
          {artistCategory || "Artist"}

          {artistCity && ` • ${artistCity}`}
        </p>
      </div>


      {/* Artist Card */}

      <div className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">

        <h2 className="text-xl font-semibold">
          Booking Details
        </h2>


        <p className="mt-2 text-sm text-gray-500">
          Fill in your event information and complete
          the payment to confirm your booking.
        </p>


        {artistPrice && (
          <div className="mt-4 rounded-xl bg-gray-50 p-4">

            <div className="flex items-center justify-between">

              <span className="text-gray-600">
                Artist Starting Price
              </span>


              <span className="text-xl font-bold">
                ₹
                {artistPrice.toLocaleString(
                  "en-IN"
                )}
              </span>

            </div>

          </div>
        )}

      </div>



      {/* Booking Form */}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm"
      >


        {/* Event Name */}

        <div>

          <label className="mb-2 block text-sm font-medium">
            Event Name *
          </label>


          <div className="relative">

            <FileText
              className="absolute left-3 top-3 text-gray-400"
              size={20}
            />


            <input

              name="eventName"

              value={
                formData.eventName
              }

              onChange={
                handleChange
              }

              placeholder="Example: Rahul Wedding Ceremony"

              className="w-full rounded-lg border py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-black"

            />

          </div>

        </div>




        {/* Event Type */}

        <div>

          <label className="mb-2 block text-sm font-medium">
            Event Type *
          </label>


          <select

            name="eventType"

            value={
              formData.eventType
            }

            onChange={
              handleChange
            }

            className="w-full rounded-lg border px-3 py-3 outline-none focus:ring-2 focus:ring-black"

          >

            <option value="">
              Select event type
            </option>


            {eventTypes.map(
              (type) => (
                <option
                  key={type}
                  value={type}
                >
                  {type}
                </option>
              )
            )}

          </select>

        </div>




        {/* Date & Time */}

        <div className="grid gap-5 md:grid-cols-2">


          <div>

            <label className="mb-2 block text-sm font-medium">
              Event Date *
            </label>


            <div className="relative">

              <CalendarDays
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />


              <input

                type="date"

                name="eventDate"

                value={
                  formData.eventDate
                }

                onChange={
                  handleChange
                }

                className="w-full rounded-lg border py-3 pl-10 pr-3"

              />

            </div>

          </div>




          <div>

            <label className="mb-2 block text-sm font-medium">
              Event Time *
            </label>


            <div className="relative">

              <Clock
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />


              <input

                type="time"

                name="eventTime"

                value={
                  formData.eventTime
                }

                onChange={
                  handleChange
                }

                className="w-full rounded-lg border py-3 pl-10 pr-3"

              />

            </div>

          </div>


        </div>




        {/* Location */}

        <div className="grid gap-5 md:grid-cols-2">


          <div>

            <label className="mb-2 block text-sm font-medium">
              City *
            </label>


            <div className="relative">

              <MapPin
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />


              <input

                name="city"

                value={
                  formData.city
                }

                onChange={
                  handleChange
                }

                placeholder="Example: Mumbai"

                className="w-full rounded-lg border py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-black"

              />

            </div>

          </div>
                    <div>

            <label className="mb-2 block text-sm font-medium">
              Guest Count
            </label>


            <div className="relative">

              <Users
                className="absolute left-3 top-3 text-gray-400"
                size={20}
              />


              <input

                type="number"

                name="guestCount"

                value={
                  formData.guestCount
                }

                onChange={
                  handleChange
                }

                placeholder="Example: 200"

                className="w-full rounded-lg border py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-black"

              />

            </div>

          </div>


        </div>




        {/* Address */}

        <div>

          <label className="mb-2 block text-sm font-medium">
            Venue Address *
          </label>


          <textarea

            name="address"

            value={
              formData.address
            }

            onChange={
              handleChange
            }

            rows={3}

            placeholder="Enter complete venue address"

            className="w-full rounded-lg border px-3 py-3 outline-none focus:ring-2 focus:ring-black"

          />

        </div>




        {/* Budget */}

        <div>

          <label className="mb-2 block text-sm font-medium">
            Your Budget *
          </label>


          <div className="relative">

            <IndianRupee
              className="absolute left-3 top-3 text-gray-400"
              size={20}
            />


            <input

              type="number"

              name="amount"

              value={
                formData.amount
              }

              onChange={
                handleChange
              }

              placeholder="Example: 25000"

              className="w-full rounded-lg border py-3 pl-10 pr-3 outline-none focus:ring-2 focus:ring-black"

            />

          </div>

        </div>




        {/* Requirements */}

        <div>

          <label className="mb-2 block text-sm font-medium">
            Special Requirements
          </label>


          <textarea

            name="specialRequirements"

            value={
              formData.specialRequirements
            }

            onChange={
              handleChange
            }

            rows={4}

            placeholder="Tell the artist about your requirements..."

            className="w-full rounded-lg border px-3 py-3 outline-none focus:ring-2 focus:ring-black"

          />

        </div>




        {/* Error */}

        {error && (

          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

            {error}

          </div>

        )}




        {/* Success */}

        {success && (

          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">

            Payment successful! Your booking has been confirmed.

          </div>

        )}




        {/* Submit Button */}

        <button

          type="submit"

          disabled={loading}

          className="flex w-full items-center justify-center gap-2 rounded-xl bg-black px-6 py-4 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"

        >

          {loading ? (

            <>

              <Loader2
                className="animate-spin"
                size={20}
              />

              Processing Payment...

            </>

          ) : (

            "Proceed to Payment"

          )}

        </button>


      </form>


    </div>
  );
}