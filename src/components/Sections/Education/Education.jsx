
export const Education = () => {
  return (
    <div className="bg-[#151516] py-10 rounded-2xl mt-10">
      <h1 className="md:text-4xl text-2xl font-medium text-center mb-10">
        Education
      </h1>

      <div className="max-w-lg mx-auto bg-[#111] rounded-lg p-6 text-white font-sans">
        <div className="flex items-start space-x-4 border border-[#3c3c5e] rounded-lg p-6">
          <div className="w-6 h-6 border-2 mt-1 border-green-500 rounded-full shrink-0"></div>

          <div className="flex-1">
            <div className="flex justify-between items-start flex-col md:flex-row gap-3">
              <h2 className="font-bold text-lg">
                Higher Secondary Certificate (HSC)
              </h2>
              <span className="bg-[#3c5e4d] px-3 py-1 rounded-full text-sm text-gray-300 whitespace-nowrap">
                2023
              </span>
            </div>

            <p className="text-green-400 mt-2">
              Govt. Barhamganj College
            </p>

            <p className="text-gray-400 text-sm mt-1">
              Board of Intermediate and Secondary Education, Dhaka, Bangladesh
            </p>

            <p className="mt-3 text-gray-300 text-sm">
              Group: Science
            </p>

            <p className="mt-1 text-gray-300 text-sm">
              GPA: 4.67 out of 5.00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
