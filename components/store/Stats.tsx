import React from 'react';

const Stats = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 items-center">
          <div className="text-center">
            <div className="bg-blue-100 p-8 rounded-lg mb-4">
              <div className="text-green-600 font-script text-2xl mb-2">1994</div>
              <div className="text-sm font-medium">PROFESSIONALS</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-orange-100 p-8 rounded-lg mb-4">
              <div className="text-green-600 font-script text-2xl mb-2">20+</div>
              <div className="text-sm font-medium">YEARS OF EXPERIENCE</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-pink-100 p-8 rounded-lg mb-4">
              <div className="text-green-600 font-script text-2xl mb-2">2500+</div>
              <div className="text-sm font-medium">PRODUCTS</div>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 p-8 rounded-lg mb-4">
              <div className="text-green-600 font-script text-2xl mb-2">99%</div>
              <div className="text-sm font-medium">SATISFIED CLIENTS</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
