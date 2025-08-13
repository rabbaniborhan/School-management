import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, SelectorIcon } from "@heroicons/react/solid";
import { Fragment, useState } from "react";

const Dropdown = ({ selected, setSelected, options }) => (
  <Listbox value={selected} onChange={setSelected}>
    <div className="relative text-xs mt-1">
      <Listbox.Button className="relative cursor-default px-3 py-3 w-72 lg:w-[450px] rounded ring-1 ring-gray-300 text-left focus:outline-none focus:ring-2 focus:ring-teal-400">
        <span className="block truncate">{selected.name}</span>
        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
          <SelectorIcon className="h-5 w-5 text-gray-400" />
        </span>
      </Listbox.Button>
      <Transition
        as={Fragment}
        leave="transition ease-in duration-100"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 text-sm z-10">
          {options.map((item, idx) => (
            <Listbox.Option
              key={idx}
              className={({ active }) =>
                `relative cursor-default select-none py-2 pl-10 pr-4 ${
                  active ? "bg-teal-100 text-teal-700" : "text-gray-900"
                }`
              }
              value={item}
            >
              {({ selected }) => (
                <>
                  <span
                    className={`block truncate ${
                      selected ? "font-medium" : "font-normal"
                    }`}
                  >
                    {item.name}
                  </span>
                  {selected && (
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-teal-600">
                      <CheckIcon className="h-5 w-5" />
                    </span>
                  )}
                </>
              )}
            </Listbox.Option>
          ))}
        </Listbox.Options>
      </Transition>
    </div>
  </Listbox>
);

const SchoolPaymentForm = () => {
  // Define separate options for each dropdown
  const classOptions = [
    { name: "Class 1" },
    { name: "Class 2" },
    { name: "Class 3" },
    { name: "Class 4" },
    { name: "Class 5" },
  ];

  const rollOptions = [
    { name: "Roll 1" },
    { name: "Roll 2" },
    { name: "Roll 3" },
    { name: "Roll 4" },
    { name: "Roll 5" },
  ];

  const sectionOptions = [
    { name: "Section A" },
    { name: "Section B" },
    { name: "Section C" },
  ];

  const sessionOptions = [
    { name: "2022-2023" },
    { name: "2023-2024" },
    { name: "2024-2025" },
  ];

  const feesOptions = [
    { name: "January" },
    { name: "February" },
    { name: "March" },
    { name: "April" },
    { name: "May" },
    { name: "June" },
    { name: "July" },
    { name: "August" },
    { name: "September" },
    { name: "October" },
    { name: "November" },
    { name: "December" },
  ];

  const paymentMethodOptions = [
    { name: "Cash" },
    { name: "Credit Card" },
    { name: "Debit Card" },
    { name: "Bank Transfer" },
    { name: "Mobile Payment" },
  ];

  // State for each dropdown
  const [classOption, setClassOption] = useState(classOptions[0]);
  const [rollOption, setRollOption] = useState(rollOptions[0]);
  const [sectionOption, setSectionOption] = useState(sectionOptions[0]);
  const [sessionOption, setSessionOption] = useState(sessionOptions[0]);
  const [feesOption, setFeesOption] = useState(feesOptions[0]);
  const [paymentMethodOption, setPaymentMethodOption] = useState(
    paymentMethodOptions[0]
  );

  return (
    <div className="lg:w-[720px] w-11/12 mx-auto py-10 px-4 rounded bg-white border border-gray-300 flex flex-col items-center">
      <form className="w-full space-y-6">
        {/* Labels for large screens */}
        <div className="hidden lg:grid grid-cols-[150px_10px_1fr] gap-3 text-gray-700 font-semibold">
          <p>Class</p>
          <p>:</p>
          <Dropdown
            selected={classOption}
            setSelected={setClassOption}
            options={classOptions}
          />

          <p>Roll No.</p>
          <p>:</p>
          <Dropdown
            selected={rollOption}
            setSelected={setRollOption}
            options={rollOptions}
          />

          <p>Section</p>
          <p>:</p>
          <Dropdown
            selected={sectionOption}
            setSelected={setSectionOption}
            options={sectionOptions}
          />

          <p>Session</p>
          <p>:</p>
          <Dropdown
            selected={sessionOption}
            setSelected={setSessionOption}
            options={sessionOptions}
          />

          <p>Fees of the Month</p>
          <p>:</p>
          <Dropdown
            selected={feesOption}
            setSelected={setFeesOption}
            options={feesOptions}
          />

          <p>Payment Method</p>
          <p>:</p>
          <Dropdown
            selected={paymentMethodOption}
            setSelected={setPaymentMethodOption}
            options={paymentMethodOptions}
          />
        </div>

        {/* For small screens */}
        <div className="lg:hidden flex flex-col gap-5">
          {[
            {
              label: "Class",
              selected: classOption,
              setter: setClassOption,
              options: classOptions,
            },
            {
              label: "Roll No.",
              selected: rollOption,
              setter: setRollOption,
              options: rollOptions,
            },
            {
              label: "Section",
              selected: sectionOption,
              setter: setSectionOption,
              options: sectionOptions,
            },
            {
              label: "Session",
              selected: sessionOption,
              setter: setSessionOption,
              options: sessionOptions,
            },
            {
              label: "Fees of the Month",
              selected: feesOption,
              setter: setFeesOption,
              options: feesOptions,
            },
            {
              label: "Payment Method",
              selected: paymentMethodOption,
              setter: setPaymentMethodOption,
              options: paymentMethodOptions,
            },
          ].map((item, idx) => (
            <div key={idx}>
              <p className="font-semibold mb-2">{item.label}</p>
              <Dropdown
                selected={item.selected}
                setSelected={item.setter}
                options={item.options}
              />
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="text-right">
          <button className="bg-primary py-3 px-8 rounded text-white hover:bg-primary-dark transition">
            Review
          </button>
        </div>
      </form>
    </div>
  );
};

export default SchoolPaymentForm;
