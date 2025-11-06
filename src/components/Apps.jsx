import React, { useState } from "react";
import Dashboard from "./Dashboard";

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([
    { username: "admin", password: "admin123", role: "admin", access: true },
    { username: "student1", password: "pass1", role: "student", access: true },
    { username: "student2", password: "pass2", role: "student", access: true },
  ]);

  const [uploadedBooks, setUploadedBooks] = useState({});

  // ✅ 100 Engineering Subjects
  const subjects = {
    "Engineering Mathematics I": ["Differentiation", "Integration", "Matrices"],
    "Engineering Physics": ["Optics", "Quantum Physics", "Semiconductors"],
    "Engineering Chemistry": ["Chemical Bonding", "Electrochemistry", "Polymers"],
    "Engineering Graphics": ["Projections", "Isometric Views", "3D Drawing"],
    "Computer Programming": ["C Language", "Loops", "Functions", "Arrays"],
    "Basic Electrical Engineering": ["DC Circuits", "AC Circuits", "Transformers"],
    "Data Structures": ["Stacks", "Queues", "Linked Lists", "Trees", "Graphs"],
    "Database Management Systems": ["SQL", "Normalization", "Transactions"],
    "Operating Systems": ["Scheduling", "Memory Management", "File System"],
    "Computer Networks": ["TCP/IP", "Routing", "Congestion Control"],
    "Software Engineering": ["SDLC", "Agile", "Testing"],
    "Digital Electronics": ["Logic Gates", "Flip-Flops", "Counters"],
    "Microprocessors": ["8085", "8086", "Assembly Language"],
    "Object-Oriented Programming": ["Classes", "Inheritance", "Polymorphism"],
    "Discrete Mathematics": ["Set Theory", "Graphs", "Combinatorics"],
    "Signals and Systems": ["LTI Systems", "Fourier Transform", "Laplace"],
    "Control Systems": ["Feedback", "Stability", "Controllers"],
    "Electrical Machines": ["DC Motors", "Induction Motors", "Synchronous Machines"],
    "Power Systems": ["Generation", "Transmission", "Distribution"],
    "Thermodynamics": ["Laws of Thermodynamics", "Heat Engines"],
    "Fluid Mechanics": ["Bernoulli’s Equation", "Flow Types", "Turbines"],
    "Strength of Materials": ["Stress", "Strain", "Bending Moment"],
    "Environmental Studies": ["Ecosystem", "Pollution", "Sustainability"],
    "Engineering Mechanics": ["Statics", "Dynamics", "Friction"],
    "Machine Design": ["Gears", "Bearings", "Shafts"],
    "Manufacturing Processes": ["Casting", "Welding", "Machining"],
    "Heat Transfer": ["Conduction", "Convection", "Radiation"],
    "Computer Architecture": ["CPU", "Memory Hierarchy", "Pipelining"],
    "VLSI Design": ["MOSFET", "Layout Design", "Fabrication"],
    "Artificial Intelligence": ["Search Algorithms", "Neural Networks"],
    "Machine Learning": ["Supervised Learning", "Regression", "Clustering"],
    "Compiler Design": ["Lexical Analysis", "Parsing", "Code Generation"],
    "Computer Graphics": ["2D Transformations", "3D Modeling"],
    "Web Technologies": ["HTML", "CSS", "JavaScript", "React"],
    "Cloud Computing": ["Virtualization", "AWS", "Azure"],
    "Cyber Security": ["Cryptography", "Network Security", "Firewalls"],
    "IoT": ["Sensors", "Raspberry Pi", "Protocols"],
    "Data Science": ["Data Cleaning", "Visualization", "Python"],
    "Big Data Analytics": ["Hadoop", "MapReduce", "Spark"],
    "Embedded Systems": ["Microcontrollers", "Timers", "Interrupts"],
    "Wireless Communication": ["Bluetooth", "Wi-Fi", "5G"],
    "Image Processing": ["Filtering", "Segmentation", "Edge Detection"],
    "Natural Language Processing": ["Tokenization", "NER", "Text Classification"],
    "Digital Signal Processing": ["DFT", "FFT", "Filtering"],
    "Artificial Neural Networks": ["Perceptron", "Backpropagation"],
    "Robotics": ["Kinematics", "Path Planning", "Actuators"],
    "Automata Theory": ["Finite Automata", "Turing Machines"],
    "Numerical Methods": ["Interpolation", "Integration", "Differentiation"],
    "Renewable Energy Systems": ["Solar", "Wind", "Hydro"],
    "Instrumentation": ["Sensors", "Transducers", "Measurements"],
    "Engineering Economics": ["Costing", "Break-even Analysis"],
    "Project Management": ["Scheduling", "Risk Management"],
    "Civil Engineering Materials": ["Concrete", "Steel", "Timber"],
    "Structural Analysis": ["Beams", "Frames", "Trusses"],
    "Transportation Engineering": ["Highways", "Traffic", "Railways"],
    "Surveying": ["GPS", "Levelling", "Theodolite"],
    "Hydrology": ["Rainfall", "Runoff", "Groundwater"],
    "Geotechnical Engineering": ["Soil Mechanics", "Foundations"],
    "Construction Management": ["Planning", "Safety", "Contracts"],
    "Building Technology": ["Design", "Codes", "Construction"],
    "Power Electronics": ["Converters", "Inverters", "Rectifiers"],
    "Renewable Energy": ["Solar", "Wind", "Hybrid Systems"],
    "Advanced Java": ["Servlets", "JSP", "Spring Boot"],
    "Mobile Application Development": ["Android", "iOS", "Flutter"],
    "Distributed Systems": ["RPC", "Consistency", "Fault Tolerance"],
    "Information Security": ["Authentication", "Encryption"],
    "Quantum Computing": ["Qubits", "Superposition"],
    "Data Warehousing": ["ETL", "OLAP"],
    "Data Mining": ["Association Rules", "Classification"],
    "Parallel Computing": ["Threads", "Synchronization"],
    "Human Computer Interaction": ["Usability", "Design Principles"],
    "Deep Learning": ["CNN", "RNN", "GAN"],
    "Computer Vision": ["Object Detection", "Image Segmentation"],
    "Digital Communication": ["Modulation", "Noise", "Error Detection"],
    "Radar Systems": ["Doppler Radar", "Antennas"],
    "Satellite Communication": ["Orbits", "Transponders"],
    "Microcontrollers": ["8051", "ARM Cortex"],
    "Analog Electronics": ["Amplifiers", "Oscillators"],
    "Biomedical Engineering": ["Sensors", "Medical Imaging"],
    "Nanotechnology": ["Nanomaterials", "Applications"],
    "Structural Dynamics": ["Vibrations", "Earthquake Resistance"],
    "Finite Element Analysis": ["Meshing", "Stress Analysis"],
    "Entrepreneurship": ["Business Models", "Funding"],
    "Ethics in Engineering": ["Professionalism", "Sustainability"],
    "Renewable Energy Technologies": ["Bioenergy", "Geothermal"],
    "Energy Storage Systems": ["Batteries", "Supercapacitors"],
    "Smart Grid": ["Demand Response", "Smart Meters"],
    "Advanced Algorithms": ["Greedy", "Dynamic Programming"],
    "Design Thinking": ["Ideation", "Prototyping"],
    "Cloud Security": ["IAM", "Encryption", "Compliance"],
    "Digital Forensics": ["Investigation", "Evidence Handling"],
    "Data Visualization": ["Dashboards", "Plotly"],
    "Simulation and Modeling": ["Monte Carlo", "System Dynamics"],
    "Information Retrieval": ["Indexing", "Ranking"],
    "Augmented Reality": ["ARCore", "ARKit"],
    "Virtual Reality": ["Unity", "VR Hardware"],
    "Quantum Mechanics": ["Wave Functions", "Operators"],
    "Semiconductor Devices": ["Diodes", "Transistors"],
    "Power Generation": ["Thermal", "Hydro", "Nuclear"],
  };

  // ✅ Login Function
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const username = form.username.value.trim();
    const password = form.password.value.trim();

    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) return alert("Invalid credentials");
    if (found.role === "student" && !found.access)
      return alert("Access Disabled by Admin");
    setCurrentUser(found);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div>
      {!currentUser ? (
        <div
          style={{
            background: "#f5f6fa",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <form
            onSubmit={handleLogin}
            style={{
              background: "white",
              padding: 30,
              borderRadius: 10,
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              width: 300,
            }}
          >
            <h2 style={{ textAlign: "center", marginBottom: 20 }}>
              Library Login
            </h2>
            <input
              type="text"
              name="username"
              placeholder="Username"
              required
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 10,
                borderRadius: 6,
                border: "1px solid #ccc",
              }}
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 15,
                borderRadius: 6,
                border: "1px solid #ccc",
              }}
            />
            <button
              type="submit"
              style={{
                width: "100%",
                padding: 10,
                background: "#27ae60",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Login
            </button>
          </form>
        </div>
      ) : (
        <Dashboard
          currentUser={currentUser}
          subjects={subjects}
          uploadedBooks={uploadedBooks}
          setUploadedBooks={setUploadedBooks}
          users={users}
          setUsers={setUsers}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
};

export default App;
