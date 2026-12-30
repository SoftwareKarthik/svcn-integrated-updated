import {
  FaUserGraduate, FaChalkboardUser, FaBuildingColumns, FaBookOpen, FaCode, FaMicrochip, FaGears,
  FaHelmetSafety, FaBriefcase, FaAtom, FaFlaskVial, FaBook, FaFlask, FaWifi, FaBedPulse, FaBus,
  FaPersonRunning, FaBuilding, FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn, FaYoutube,
  FaLocationDot, FaPhone, FaEnvelope, FaClock, FaArrowRight, FaCheck, FaQuoteLeft, FaStar,
  FaChevronLeft, FaChevronRight, FaXmark, FaBars, FaAngleUp, FaCalendarDays, FaTrophy, FaUserLock,
  FaGraduationCap, FaMagnifyingGlassPlus, FaCircleCheck, FaBullhorn, FaClockRotateLeft,
  FaBrain, FaBolt, FaChartBar, FaChartLine, FaCalculator, FaDatabase, FaDisplay,
  FaNetworkWired, FaShieldHalved, FaTowerBroadcast, FaUserTie, FaUsers,
  FaHandshake, FaImage,
} from "react-icons/fa6";

const MAP = {
  students: FaUserGraduate, faculty: FaChalkboardUser, departments: FaBuildingColumns, courses: FaBookOpen,
  code: FaCode, chip: FaMicrochip, gear: FaGears, build: FaHelmetSafety, briefcase: FaBriefcase, atom: FaAtom,
  microchip: FaMicrochip,
  flask: FaFlaskVial, book: FaBook, lab: FaFlask, library: FaBookOpen, wifi: FaWifi, hostel: FaBedPulse,
  bus: FaBus, sports: FaPersonRunning, building: FaBuilding, facebook: FaFacebookF, twitter: FaXTwitter,
  instagram: FaInstagram, linkedin: FaLinkedinIn, youtube: FaYoutube, pin: FaLocationDot, phone: FaPhone,
  mail: FaEnvelope, clock: FaClock, arrow: FaArrowRight, check: FaCheck, quote: FaQuoteLeft, star: FaStar,
  prev: FaChevronLeft, next: FaChevronRight, close: FaXmark, menu: FaBars, up: FaAngleUp,
  calendar: FaCalendarDays, trophy: FaTrophy, login: FaUserLock, cap: FaGraduationCap,
  zoom: FaMagnifyingGlassPlus, ok: FaCircleCheck, news: FaBullhorn, history: FaClockRotateLeft,
  brain: FaBrain, bolt: FaBolt, chartBar: FaChartBar, chartLine: FaChartLine, calculator: FaCalculator,
  database: FaDatabase, display: FaDisplay, network: FaNetworkWired, shield: FaShieldHalved,
  broadcast: FaTowerBroadcast, userTie: FaUserTie, users: FaUsers, handshake: FaHandshake, image: FaImage,
};

export default function Icon({ name, ...props }) {
  const C = MAP[name];
  return C ? <C aria-hidden="true" {...props} /> : null;
}
