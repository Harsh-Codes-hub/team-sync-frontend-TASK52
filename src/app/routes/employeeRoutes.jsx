import Attendance from "../../features/employees/Attendance/ui/pages/Attendance";
import MyTask from "../../features/employees/MyTask/ui/pages/MyTask";
import Profile from "../../features/employees/profile/ui/pages/Profile";

export let employeeRoutes = [
  {
    path: "/home/myTask",
    element: <MyTask />,
  },

  {
    path: "/home/attendance",
    element: <Attendance />,
  },

  {
    path: "/home/profile",
    element: <Profile />,
  },
];