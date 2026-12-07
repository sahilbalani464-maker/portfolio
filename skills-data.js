/*
  Edit this file to customize your portfolio.
  Level guide: 1 = Exploring, 2 = Beginner, 3 = Developing,
               4 = Proficient, 5 = Advanced.
  Keep ratings honest and update them as you gain experience.
*/
const SKILL_DATA = {
  disciplines: [
    { id: "biomedical", name: "Biomedical", color: "#91b76c" },
    { id: "mechanical", name: "Mechanical", color: "#7d9fbc" },
    { id: "software", name: "Software & Data", color: "#b29acb" },
    { id: "electrical", name: "Electrical & Embedded", color: "#d2a66f" },
    { id: "research", name: "Research & Systems", color: "#c58e8e" }
  ],
  skills: [
    {id:"physiology",name:"Human Physiology",discipline:"biomedical",level:1,description:"Understanding how body systems function and interact, with a focus on movement and neurological function.",related:["biomaterials","neuro","medical-devices"]},
    {id:"neuro",name:"Neuroscience",discipline:"biomedical",level:1,description:"Foundational study of the nervous system, motor control, and neural signaling.",related:["eeg","emg","physiology"]},
    {id:"eeg",name:"EEG Signal Analysis",discipline:"biomedical",level:1,description:"Learning how to interpret brain-signal data and extract useful features for research applications.",related:["signal-processing","python","neuro"]},
    {id:"emg",name:"EMG",discipline:"biomedical",level:1,description:"Exploring muscle electrical activity as a way to study movement and support assistive technology.",related:["sensors","signal-processing","neuro"]},
    {id:"medical-devices",name:"Medical Devices",discipline:"biomedical",level:1,description:"Design considerations for devices that measure, support, or restore human function.",related:["prosthetics","sensors","physiology"]},
    {id:"prosthetics",name:"Prosthetics & Orthotics",discipline:"biomedical",level:1,description:"Study of assistive devices, biomechanics, fit, function, and human-device interaction.",related:["cad","biomechanics","medical-devices"]},
    {id:"biomaterials",name:"Biomaterials",discipline:"biomedical",level:1,description:"Exploring materials used in contact with biological systems and the properties that make them suitable.",related:["materials","medical-devices"]},
    {id:"medical-imaging",name:"Medical Imaging",discipline:"biomedical",level:1,description:"Learning how imaging modalities represent anatomy and how image data can be analyzed.",related:["computer-vision","python"]},
    {id:"biomechanics",name:"Biomechanics",discipline:"biomedical",level:1,description:"Applying mechanics to human movement, forces, and the interaction between the body and devices.",related:["mechanics","prosthetics","physiology"]},
    {id:"cad",name:"CAD",discipline:"mechanical",level:1,description:"Computer-aided design for modeling parts, assemblies, and concepts before fabrication.",related:["3d-printing","prototyping","mechanics"]},
    {id:"solidworks",name:"SolidWorks / Fusion 360",discipline:"mechanical",level:1,description:"Developing 3D modeling and engineering design workflows in CAD software.",related:["cad","prototyping"]},
    {id:"mechanics",name:"Engineering Mechanics",discipline:"mechanical",level:1,description:"Foundational statics and dynamics concepts used to understand forces and motion.",related:["biomechanics","materials"]},
    {id:"materials",name:"Materials Science",discipline:"mechanical",level:1,description:"Understanding material properties, structure, selection, and performance.",related:["biomaterials","mechanics"]},
    {id:"3d-printing",name:"3D Printing",discipline:"mechanical",level:1,description:"Additive manufacturing concepts, design constraints, and iterative fabrication.",related:["cad","prototyping"]},
    {id:"prototyping",name:"Prototyping",discipline:"mechanical",level:1,description:"Building and refining early design concepts through testing and iteration.",related:["cad","3d-printing","sensors"]},
    {id:"python",name:"Python",discipline:"software",level:1,description:"Programming fundamentals for data analysis, automation, and scientific computing.",related:["signal-processing","computer-vision","machine-learning"]},
    {id:"signal-processing",name:"Signal Processing",discipline:"software",level:1,description:"Methods for cleaning, transforming, and analyzing measured signals such as EEG and EMG.",related:["eeg","emg","python"]},
    {id:"machine-learning",name:"Machine Learning",discipline:"software",level:1,description:"Learning data-driven methods for classification, prediction, and pattern recognition.",related:["python","computer-vision"]},
    {id:"computer-vision",name:"Computer Vision",discipline:"software",level:1,description:"Using computational methods to extract information from images and video.",related:["medical-imaging","python","machine-learning"]},
    {id:"data-analysis",name:"Data Analysis",discipline:"software",level:1,description:"Organizing, visualizing, and interpreting experimental or observational datasets.",related:["python","research-methods"]},
    {id:"circuits",name:"Circuits",discipline:"electrical",level:1,description:"Foundational electrical concepts for understanding and building sensor systems.",related:["sensors","microcontrollers"]},
    {id:"sensors",name:"Sensors & Instrumentation",discipline:"electrical",level:1,description:"Measuring physical or biological signals and converting them into usable data.",related:["circuits","emg","medical-devices"]},
    {id:"microcontrollers",name:"Microcontrollers",discipline:"electrical",level:1,description:"Learning embedded computing concepts for reading sensors and controlling devices.",related:["arduino","circuits"]},
    {id:"arduino",name:"Arduino",discipline:"electrical",level:1,description:"Prototyping with microcontroller boards, inputs, outputs, and simple embedded programs.",related:["microcontrollers","sensors"]},
    {id:"research-methods",name:"Research Methods",discipline:"research",level:1,description:"Developing skills in literature review, experimental design, and evaluating evidence.",related:["data-analysis","technical-writing"]},
    {id:"technical-writing",name:"Technical Writing",discipline:"research",level:1,description:"Communicating technical work clearly through reports, documentation, and presentations.",related:["research-methods","data-analysis"]}
  ]
};
