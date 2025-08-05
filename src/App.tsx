import React from 'react';
import { ConfigProvider, App as AntApp } from 'antd';
import Dashboard from './components/Dashboard';
import './App.css';

const App: React.FC = () => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 6,
        },
      }}
    >
      <AntApp>
        <Dashboard />
      </AntApp>
    </ConfigProvider>
  );
};

export default App;
