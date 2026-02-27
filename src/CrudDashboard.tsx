import CssBaseline from '@mui/material/CssBaseline';
// 💡 react-router 대신 react-router-dom에서 직관적인 라우터 도구를 가져옵니다.
import { Routes, Route } from 'react-router-dom'; 
import DashboardLayout from './components/DashboardLayout';
import EmployeeList from './components/EmployeeList';
import EmployeeShow from './components/EmployeeShow';
import EmployeeCreate from './components/EmployeeCreate';
import EmployeeEdit from './components/EmployeeEdit';
import NotificationsProvider from './hooks/useNotifications/NotificationsProvider';
import DialogsProvider from './hooks/useDialogs/DialogsProvider';
import AppTheme from './theme/AppTheme';
import {
  dataGridCustomizations,
  datePickersCustomizations,
  sidebarCustomizations,
  formInputCustomizations,
} from './theme/customizations';

const themeComponents = {
  ...dataGridCustomizations,
  ...datePickersCustomizations,
  ...sidebarCustomizations,
  ...formInputCustomizations,
};

export default function CrudDashboard(props: { disableCustomTheme?: boolean }) {
  return (
    <AppTheme {...props} themeComponents={themeComponents}>
      <CssBaseline enableColorScheme />
      <NotificationsProvider>
        <DialogsProvider>
          <Routes>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<EmployeeList />} />
              <Route path="/employees" element={<EmployeeList />} />
              <Route path="/employees/new" element={<EmployeeCreate />} />
              {/* <Route path="/employees/:employeeId" element={<EmployeeShow />} /> */}
              <Route path="/employees/:name" element={<EmployeeShow />} />
              {/* <Route path="/employees/:employeeId/edit" element={<EmployeeEdit />} /> */}
              <Route path="/employees/:name/edit" element={<EmployeeEdit />} />
              <Route path="*" element={<EmployeeList />} />
            </Route>
          </Routes>
        </DialogsProvider>
      </NotificationsProvider>
    </AppTheme>
  );
}