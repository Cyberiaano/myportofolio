import { FaTwitter, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import Profile from './components/profile';
import Contact from './components/Contact';
import i1 from './i1.png';
import i2 from './i2.png';
import i3 from './i3.png';
const experiences = [
  {
    period: '2023-Present',
    title: 'AI-Powered Image Recognition System',
    description: 'Developed an AI-powered image recognition system using deep learning techniques to classify and identify objects in images with high accuracy.',
    tasks: [
      'Designed and implemented convolutional neural networks (CNNs) for image classification tasks.',
      'Utilized transfer learning with pre-trained models such as ResNet and VGG to improve model performance.',

    ],
    tags: [
      { label: 'Python', colorClass: 'text-blue-300' },
      { label: 'PyTorch', colorClass: 'text-red-300' },
      { label: 'Deep Learning', colorClass: 'text-purple-300' },
      { label: 'Flask', colorClass: 'text-green-300' },
      { label: 'Docker', colorClass: 'text-yellow-300' }
    ]
  },
  {
    period: '2022 - 2023',
    title: 'NLP Chatbot for Customer Support',
    description: 'Created an NLP-based chatbot to assist customers with common inquiries and support requests, improving response times and customer satisfaction.',
    tasks: [
      'Developed natural language processing (NLP) models using Hugging Face Transformers for intent recognition and entity extraction.',
      'Integrated the chatbot with a web interface using React for seamless user interaction.',
    ],
    tags: [
      { label: 'JavaScript', colorClass: 'text-yellow-300' },
      { label: 'React', colorClass: 'text-blue-300' },
      { label: 'NLP', colorClass: 'text-purple-300' },
      { label: 'Hugging Face', colorClass: 'text-pink-300' },
      { label: 'AWS', colorClass: 'text-orange-300' }
    ]
  },
  {
    period: '2020 - 2022',
    title: 'AI-Driven Recommendation System',
    description: 'Implemented an AI-driven recommendation system to provide personalized product recommendations based on user behavior and preferences.',
    tasks: [
      'Built collaborative filtering and content-based filtering algorithms to generate recommendations.',
      'Analyzed user interaction data to improve recommendation accuracy and relevance.',
    ],
    tags: [
      { label: 'Python', colorClass: 'text-blue-300' },
      { label: 'Scikit-learn', colorClass: 'text-green-300' },
      { label: 'Machine Learning', colorClass: 'text-purple-300' },
      { label: 'Pandas', colorClass: 'text-yellow-300' },
      { label: 'SQL', colorClass: 'text-red-300' }
    ]
  },
  {
    period: '2018 - 2020',
    title: 'Computer Vision for Medical Imaging',
    description: 'Developed computer vision algorithms to analyze medical images for disease detection and diagnosis, enhancing the accuracy of medical assessments.',
    tasks: [
      'Implemented image segmentation techniques to isolate regions of interest in medical scans.',
      'Collaborated with medical professionals to validate algorithm performance and ensure clinical relevance.',
    ],
    tags: [
      { label: 'Python', colorClass: 'text-blue-300' },
      { label: 'OpenCV', colorClass: 'text-green-300' },
      { label: 'Computer Vision', colorClass: 'text-purple-300' },
      { label: 'Keras', colorClass: 'text-red-300' },
      { label: 'Jupyter', colorClass: 'text-yellow-300' }
    ]
  } 
];
const Projects = [
  {
    photo: i1,
    title: 'Real-Time Object Detection App',
    description: 'A mobile application that uses AI to detect and classify objects in real-time through the device camera.',
    tags: [
      { label: 'Flutter', colorClass: 'text-blue-300' },
      { label: 'TensorFlow Lite', colorClass: 'text-green-300' },
      { label: 'Mobile Development', colorClass: 'text-purple-300' }
    ]
  },
  {
    photo: i2,
    title: 'Sentiment Analysis Tool',
    description: 'A web-based tool that analyzes customer reviews and feedback to determine sentiment and provide insights for businesses.',
    tags: [
      { label: 'JavaScript', colorClass: 'text-yellow-300' },
      { label: 'Node.js', colorClass: 'text-green-300' },
      { label: 'NLP', colorClass: 'text-purple-300' }
    ]
  },
  {
    photo: i3,
    title: 'E-commerce Recommendation Engine',
    description: 'An AI-powered recommendation engine that suggests products to users based on their browsing and purchase history.An AI-powered recommendation engine that suggests products to users based on their browsing and purchase histor. An AI-powered recommendation engine that suggests products to users based on their browsing and purchase histor.An AI-powered recommendation engine that suggests products to users based on their browsing and purchase histor',
    tags: [
      { label: 'Python', colorClass: 'text-blue-300' },
      { label: 'Django', colorClass: 'text-green-300' },
      { label: 'Machine Learning', colorClass: 'text-purple-300' }
    ]
  }
];


function App() {

  return (
    <>
        <div className="bg-white  w-screen h-screen">
          {/* FIXED LEFT COLUMN */}
          <section className="bg-white p-6 shadow w-1/3 h-screen fixed top-0 left-0 overflow-y-auto ">
            {/* Effet color graded en arrière-plan */}
          <div
            aria-hidden="true"
            className="absolute h-full w-full inset-0 transform-gpu overflow-hidden blur-3xl -mt-20 -z-10"
            >
            <div
              style={{
              clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
              className="relative left-1/2 h-full w-full aspect-1155/678 max-w-none -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
            />  
            </div>
          <div className="flex flex-col items-center mb-4">
            {/* Profile Section */}
            <Profile />
            {/* Navigation */}
            <div className="flex space-x-6 flex center top-[75%] mt-16">
              <a href="#about">ABOUT</a>
              <a href="#exp">EXPERIENCES</a>
              <a href="#Projects">PROJECTS</a>
              <a href="#contact">CONTACT</a>
            </div>

            {/* Social Links */}
            <div className="flex space-x-6 flex bottom-5 center mt-15">
              <a href="#" className="text-2xl"><FaTwitter /></a>
              <a href="#" className="text-2xl"><FaLinkedin /></a>
              <a href="#" className="text-2xl"><FaGithub /></a>
              <a href="#" className="text-2xl"><FaEnvelope /></a>
            </div>
          </div>
        </section>

        {/* SCROLLABLE RIGHT COLUMN */}
        <section  className="bg-white p-6 ml-[33.33%] w-2/3 h-full overflow-y-auto scroll-smooth">          
          {/* Dummy scrollable content */}
          <div  className="space-y-6">
            {/* About  */} 
            <p id = "about" className="font-sans max-w-2xl text-gray-700 leading-relaxed ml-32 mt-8" style={{ fontFamily: 'Poppins, sans-serif' }}>
              I’m a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering. My favorite work lies at the intersection of design and development, creating experiences that not only look great but are meticulously built for performance and usability.
            </p>
            <p id="about" className="font-sans max-w-2xl text-gray-700 leading-relaxed ml-32 mt-4" style={{ fontFamily: 'Poppins, sans-serif' }}>Currently, I'm a Senior Front-End Engineer at Klaviyo, specializing in accessibility. I contribute to the creation and maintenance of UI components that power Klaviyo’s frontend, ensuring our platform meets web accessibility standards and best practices to deliver an inclusive user experience.</p>
            <p id="about" className="font-sans max-w-2xl text-gray-700 leading-relaxed ml-32 mt-4" style={{ fontFamily: 'Poppins, sans-serif' }}>In the past, I've had the opportunity to develop software across a variety of settings — from advertising agencies and large corporations to start-ups and small digital product studios. Additionally, I also released a comprehensive video course a few years ago, guiding learners through building a web app with the Spotify API.</p>
            <p id="about" className="font-sans max-w-2xl text-gray-700 leading-relaxed ml-32 mt-4" style={{ fontFamily: 'Poppins, sans-serif' }}>In my spare time, I’m usually climbing, playing tennis, hanging out with my wife and two cats, or running around Hyrule searching for Korok seeds.</p>
            {/* Experiences */}
              {/* Right column (content) */}
              {experiences.map((experience, index) => (
                <div id= "exp" key={index} className="bg-green rounded-xl shadow-lg p-6 mb-8 flex flex-col md:flex-row gap-8 transition-transform duration-300 ease-in-out hover:scale-105 rounded-lg">
                  {/* Left column (date) */}
                  <div className="text-gray-400 text-sm w-32 flex-shrink-0">{experience.period}</div>

                  {/* Right column (content) */}
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-2">{experience.title}</h3>
                    <p className="text-gray-300 mb-3">{experience.description}</p>
                    <ul className="list-disc list-inside text-gray-400 space-y-1">
                      {experience.tasks.map((task: string, idx: number) => (
                        <li key={idx}>{task}</li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {experience.tags.map((tag: { label: string, colorClass: string }, idx: number) => (
                        <span key={idx} className={`bg-[#1f2b45] ${tag.colorClass} text-xs px-3 py-1 rounded-full`}>
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              ))}
        </div>
        {/* Projects */}
        {Projects.map((project, index) => (
        <div id = "Projects" key={index} className="bg-green rounded-xl shadow-lg p-6 mb-8 flex flex-col md:flex-row gap-8 transition-transform duration-300 ease-in-out hover:scale-105 rounded-lg">
          {/* Project Section */}
          <div className="">
            <div className="grid grid-cols-2 gap-4">
              {/* Colonne image + titre */}
              <div className="col-span-1">
                <h3 className="text-lg font-semibold text-black mb-2">{project.title}</h3>
                {project.photo && (
                  <img
                    src={project.photo}
                    alt={project.title}
                    className="w-1/2 h-auto object-cover object-center"
                  />
                )}
              </div>

              {/* Colonne description */}
              <div className="col-span-1 flex items-center">
                <p className="text-gray-300 mb-3">{project.description}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`bg-[#1f2b45] ${tag.colorClass} text-xs px-3 py-1 rounded-full`}
                >
                  {tag.label}
                </span>
              ))}

        </div>
      </div>
    </div>

))}

        {/* Contact Section*/} 
        <div id = "contact" >
          <Contact></Contact>
        </div>
        
        </section>
      </div>
    </>
  );
}

export default App;
