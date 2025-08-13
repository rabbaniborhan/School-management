import Image from "next/image";
import teacherData from "../../constants/teacherData";

// <---------------The parent component is teacher-info/index.jsx---------------------->

const Teachers = ({ alterText }) => {
  return (
    <div className="w-11/12 mx-auto py-20 mb-10">
      <h2 className="text-latest-news-color text-center text-4xl my-5 font-bold">
        {alterText ? "Staff Info" : "Teacher Info"}
      </h2>
      <div className="mb-5 xl:mb-10">
        <div className="flex justify-center items-center">
          <span className="bg-primary p-2 mr-[-2px] table-polygon"></span>
          <span className="w-72 py-[1px] bg-primary"></span>
          <span className="bg-primary p-2 ml-[-2px] table-polygon"></span>
        </div>
        <div className="flex justify-center items-center">
          <span className="bg-primary p-2 mr-[-2px] table-polygon"></span>
          <span className="w-52 py-[1px] bg-primary"></span>
          <span className="bg-primary p-2 ml-[-2px] table-polygon"></span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-10 w-4/5 mx-auto mt-12">
        {teacherData.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md flex flex-col justify-center items-center space-y-2 p-6"
          >
            <Image src={item.image} alt={item.name} height={250} width={250} />
            <h3 className="text-primary-color font-semibold text-xl">
              {item.name}
            </h3>
            <h4 className="text-primary-color font-semibold text-base">
              {item.title}
            </h4>
            <div className="text-[#0D1530CC]">
              <p>{item.number}</p>
              <p>{item.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teachers;
