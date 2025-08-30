import "@/app/globals.css";

export default function About() {
  return (
    <div className="min-h-auto bg-white px-4 py-8 md:px-8 lg:px-16 ">
      <div className="max-w-7xl mx-auto">
        {/* Header with open to work badge */}
        <div className="mb-8 md:mb-12">
          <div className="inline-flex items-center bg-green-700 text-white px-6 py-3 rounded-full text-sm font-medium">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></div>
            open to work
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight">
                hi, i am Atharva
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mt-4">
                Web developer and Designer
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg max-w-lg">
              "A passionate Web Developer specialized in React, Node, and modern
              web solutions."
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="/Atharvawagh.pdf"
                download
                className="bg-green-700 text-white px-8 py-3 rounded-full font-medium hover:bg-green-800 transition-colors"
              >
                Download CV
              </a>
              <a
                href="https://www.linkedin.com/in/atharvawagh2005/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-200 text-green-800 px-8 py-3 rounded-full font-medium hover:bg-green-300 transition-colors"
              >
                Linkdln
              </a>
            </div>
          </div>

          {/* Right Content - Images */}
          <div className="space-y-6">
            {/* Top Images Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Code Image */}
              <div className="bg-gray-900 rounded-2xl p-4 h-48 flex items-center justify-center">
                <div className="text-green-400 font-mono text-xs leading-relaxed">
                  <div className="text-pink-400">import</div>
                  <div className="text-blue-400">function</div>
                  <div className="text-yellow-400">const</div>
                  <div className="text-green-400">useState</div>
                  <div className="text-purple-400">return</div>
                  <div className="text-orange-400">export</div>
                </div>
              </div>

              {/* Workspace Image */}
              <div className="bg-gradient-to-br from-orange-200 to-orange-300 rounded-2xl h-48 flex items-center justify-center">
                <img
                  src="./Atharva wagh.jpeg"
                  alt=""
                  className="w-full h-full object-cover object-[50%_20%] rounded-2xl shadow-lg"
                />
              </div>
            </div>

            {/* Recent Work Card */}
            <div className="bg-green-200 rounded-2xl p-6">
              <h3 className="text-green-800 font-semibold text-lg mb-2">
                the most recently i work
              </h3>
              <p className="text-green-700">with Mastcore</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
