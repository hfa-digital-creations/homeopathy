const ConditionsGrid = ({ conditions = [] }) => {
  return (
    <section className="w-full bg-[#F0F4F0] px-4 py-12 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Grid — 4 cols desktop, 2 tablet, 1 mobile */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {conditions.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm"
            >
              {/* Icon Box */}
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ backgroundColor: "#E8F5E9" }}
              >
                {item.icon}
              </div>

              {/* Text */}
              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold leading-snug text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ConditionsGrid;