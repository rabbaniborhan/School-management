import { useState } from "react";
import { Selector } from "../../../components";

const AdmissionPaymentForm = () => {
  const data = [{ name: "Please select" }, { name: "Default" }];
  const [formData, setFormData] = useState({
    applicationId: "",
    password: "",
    paymentMethod: "",
    phone: "",
    amount: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="bg-white border border-gray-300 p-10 w-[650px] mx-auto rounded-lg shadow-sm">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-[auto_20px_1fr] gap-x-4 gap-y-6 items-center"
      >
        {/* Row 1 */}
        <label className="font-semibold text-primary-text">
          Application ID
        </label>
        <span>:</span>
        <input
          className="outline-none ring-1 ring-gray-300 p-2 rounded w-full"
          type="text"
          name="applicationId"
          value={formData.applicationId}
          onChange={handleChange}
          placeholder="Enter Application ID"
          required
        />

        {/* Row 2 */}
        <label className="font-semibold text-primary-text">Password</label>
        <span>:</span>
        <input
          className="outline-none ring-1 ring-gray-300 p-2 rounded w-full"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter Password"
          required
        />

        {/* Row 3 */}
        <label className="font-semibold text-primary-text">
          Payment Method
        </label>
        <span>:</span>
        <Selector
          data={data}
          style={true}
          onChange={(e) =>
            setFormData({ ...formData, paymentMethod: e.target.value })
          }
        />

        {/* Row 4 */}
        <label className="font-semibold text-primary-text">Phone Number</label>
        <span>:</span>
        <input
          className="outline-none ring-1 ring-gray-300 p-2 rounded w-full"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter Phone Number"
          required
        />

        {/* Row 5 */}
        <label className="font-semibold text-primary-text">Amount</label>
        <span>:</span>
        <input
          className="outline-none ring-1 ring-gray-300 p-2 rounded w-full"
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Enter Amount"
          required
        />

        {/* Button row */}
        <div></div>
        <div></div>
        <button
          type="submit"
          className="py-2 px-8 bg-primary text-white text-lg rounded hover:bg-primary/90 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AdmissionPaymentForm;
