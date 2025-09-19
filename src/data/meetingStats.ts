import {
  FaCalendarAlt,
  FaUserFriends,
  FaUserPlus,
  FaClock,
  FaCheckCircle,
  FaUsers,
  FaCalendarCheck,
} from "react-icons/fa";

export const meetingStats = [
  {
    title: "Today's Live Meetings",
    value: 53,
    change: "+55%",
    description: "since yesterday",
    Icon: FaCalendarAlt,
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    title: "Active Participants",
    value: 42,
    change: "+10%",
    description: "compared to last week",
    Icon: FaUserFriends,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "New Invites Sent",
    value: 8,
    change: "-5%",
    description: "compared to last week",
    Icon: FaUserPlus,
    gradient: "from-green-400 to-teal-500",
  },
  {
    title: "Total Scheduled",
    value: 120,
    change: "+5%",
    description: "than last month",
    Icon: FaClock,
    gradient: "from-orange-400 to-yellow-400",
  },
];

export const completedMeetingStats = [
  {
    title: "Meetings Completed Today",
    value: 35,
    change: "+25%",
    description: "since yesterday",
    Icon: FaCheckCircle,
    gradient: "from-green-500 to-emerald-400",
  },
  {
    title: "Participants Attended",
    value: 38,
    change: "+12%",
    description: "compared to last week",
    Icon: FaUsers,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Feedback Received",
    value: 6,
    change: "-2%",
    description: "compared to last week",
    Icon: FaUserPlus,
    gradient: "from-blue-400 to-teal-400",
  },
  {
    title: "Total Completed Meetings",
    value: 110,
    change: "+8%",
    description: "than last month",
    Icon: FaCalendarCheck,
    gradient: "from-orange-400 to-yellow-400",
  },
];

export const upcomingMeetingStats = [
  {
    title: "Meetings Scheduled Today",
    value: 28,
    change: "+18%",
    description: "since yesterday",
    Icon: FaCalendarAlt,
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    title: "Expected Participants",
    value: 45,
    change: "+10%",
    description: "compared to last week",
    Icon: FaUserFriends,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Invitations Sent",
    value: 12,
    change: "+5%",
    description: "compared to last week",
    Icon: FaUserPlus,
    gradient: "from-green-400 to-emerald-400",
  },
  {
    title: "Total Upcoming Meetings",
    value: 150,
    change: "+15%",
    description: "than last month",
    Icon: FaClock,
    gradient: "from-orange-400 to-yellow-500",
  },
];
