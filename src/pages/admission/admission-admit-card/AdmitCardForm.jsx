import React from "react";
import { Selector } from "../../../components";

const AdmitCardForm = () => {
  const data = [{ name: "Please select" }];

  return (
    <div className="bg-white shadow-lg rounded-lg p-10 w-[650px] mx-auto border border-gray-200">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
        Admit Card Login
      </h2>

      <form className="space-y-6">
        {/* Application ID */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Application ID
          </label>
          <input
            className="outline-none border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary p-3 w-full rounded-md placeholder-gray-400 transition"
            type="text"
            name="applicationId"
            placeholder="Enter your Application ID"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            className="outline-none border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary p-3 w-full rounded-md placeholder-gray-400 transition"
            type="password"
            name="password"
            placeholder="Enter your Password"
          />
        </div>

        {/* Class Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Class
          </label>
          <Selector data={data} style={true} />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-md text-lg font-semibold shadow transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AdmitCardForm;
