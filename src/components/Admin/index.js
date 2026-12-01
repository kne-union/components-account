import { Routes, Route } from 'react-router-dom';
import { Provider } from '../../common/context';
import InitAdminPage from './InitAdmin';
import HomePage from './HomePage';
import Tenant, { Detail as TenantDetail } from './Tenant';
import User from './User';
import Permission from './Permission';
import OperationLog from './OperationLog';

export const InitAdmin = ({ baseUrl = '/admin', ...props }) => {
  return (
    <Provider value={{ baseUrl, ...props }}>
      <InitAdminPage />
    </Provider>
  );
};

const Admin = ({ baseUrl = '/admin', ...props }) => {
  return (
    <Provider value={{ baseUrl, ...props }}>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="tenant" element={<Tenant />} />
        <Route path="tenant/detail/:id" element={<TenantDetail />} />
        <Route path="user" element={<User />} />
        <Route path="permission" element={<Permission isEdit />} />
        <Route path="log" element={<OperationLog />} />
      </Routes>
    </Provider>
  );
};

export default Admin;
