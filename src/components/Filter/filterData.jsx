import {
  FaFileAlt,
  FaIdCard,
  FaWallet,
  FaCertificate,
  FaBook,
  FaBriefcase,
} from "react-icons/fa";

export const allCards = [
  {
    id: 1,
    title: "Passport Application",
    fee: "₹1500",
    time: "15-20 days",
    category: "identity",
    image: "/passport.png",
    description:
      "Apply for a new or renewal of your passport online. Fast and secure process.",
    requiredDocs: ["Aadhar", "PAN", "Photo", "Form 60", "Address Proof"],
  },
  {
    id: 2,
    title: "PAN Card",
    fee: "₹107",
    time: "7-10 days",
    category: "identity",
    image: "/pancard.png",
    description:
      "Easily apply or update your PAN card online through verified steps.",
    requiredDocs: ["Aadhar", "Photo", "Form 49A", "ID Proof","Address Proof"],
  },
  {
    id: 3,
    title: "Aadhar Update",
    fee: "₹50",
    time: "5-7 days",
    category: "identity",
    image: "/aadharcard.png",
    description:
      "Update your name, address or photo in Aadhar with valid documents.",
    requiredDocs: ["Old Aadhar", "Address Proof", "Photo"],
  },
  {
    id: 4,
    title: "Driving License",
    fee: "₹100",
    time: "7-10 days",
    category: "certificates",
    image: "/driving license.png",
    description:
      "Apply for a learner or permanent driving license hassle-free.",
    requiredDocs: ["Age Proof", "Address Proof", "Passport Size Photo"],
  },
  {
    id: 5,
    title: "Caste Certificate",
    fee: "₹90",
    time: "5-10 days",
    category: "certificates",
    image: "https://via.placeholder.com/40",
    description:
      "Get your official caste certificate issued by the authority online.",
    requiredDocs: ["Application Form", "Affidavit", "Caste Proof"],
  },
  {
    id: 6,
    title: "Insurance",
    fee: "₹50",
    time: "2-3 days",
    category: "financial",
    image: "/insurance.png",
    description:
      "Submit your documents for insurance application or renewal.",
    requiredDocs: ["ID Proof", "Policy Number", "Payment Receipt"],
  },
  {
    id: 7,
    title: "Scholarship Application",
    fee: "Free",
    time: "Varies",
    category: "education",
    image: "https://via.placeholder.com/40",
    description:
      "Apply for various state and central scholarships for students.",
    requiredDocs: ["Bonafide", "Income Certificate", "Previous Marksheets"],
  },
  {
    id: 8,
    title: "Bonafide Certificate",
    fee: "₹60",
    time: "2-3 days",
    category: "education",
    image: "https://via.placeholder.com/40",
    description:
      "Apply for a bonafide certificate required for educational purposes.",
    requiredDocs: ["Application Form", "ID Card", "Fee Receipt"],
  },
  {
    id: 9,
    title: "Employment NOC",
    fee: "₹75",
    time: "5 days",
    category: "employment",
    image: "https://via.placeholder.com/40",
    description:
      "Request a No Objection Certificate for employment or job switch.",
    requiredDocs: ["Request Letter", "Employee ID", "Appointment Letter"],
  },
];

export const allFilters = [
  { label: "All", value: "all", icon: <FaFileAlt /> },
  { label: "Identity", value: "identity", icon: <FaIdCard /> },
  { label: "Financial", value: "financial", icon: <FaWallet /> },
  { label: "Certificates", value: "certificates", icon: <FaCertificate /> },
  { label: "Education", value: "education", icon: <FaBook /> },
  { label: "Employment", value: "employment", icon: <FaBriefcase /> },
];
