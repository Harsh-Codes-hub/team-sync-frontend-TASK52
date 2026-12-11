import AllDepartment from "../../features/admin/departments/ui/pages/AllDepartment";
import Department from "../../features/admin/departments/ui/pages/Department";
// import Document from "../../features/admin/documents/ui/pages/Document";
import AddEmployee from "../../features/admin/employees/ui/pages/AddEmployee";
import Employee from "../../features/admin/employees/ui/pages/Employee";
import Task from "../../features/admin/tasks/ui/pages/Task";

export let adminRoutes = [
  {
    path: "/home/employee",
    element: <Employee />,
  },
  {
    path: "/home/add-employee",
    element: <AddEmployee />,
  },
  {
    path: "/home/task",
    element: <Task />,
  },
  {
    path: "/home/department",
    element: <Department />,
  },
  {
    path: "/home/all-departments",
    element: <AllDepartment />,
  },
];