import React, { useState } from 'react';
import { Layout, Alert, Spin, Button, Drawer } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import TimelineSlider from './TimelineSlider';
import Map from './Map';
import DataSourceSidebar from './DataSourceSidebar';
import { useWeatherData } from '../hooks/useWeatherData';

const { Header, Sider, Content } = Layout;

const Dashboard: React.FC = () => {
  const { loading, error } = useWeatherData();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const isMobile = window.innerWidth <= 768;

  const SidebarContent = () => (
    <DataSourceSidebar />
  );

  return (
    <Layout style={{ height: '100vh' }}>
      <Header style={{ 
        padding: '0 16px', 
        background: '#fff', 
        borderBottom: '1px solid #d9d9d9',
        height: 'auto',
        lineHeight: 'normal'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          height: '100%'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {isMobile && (
              <Button
                type="text"
                icon={<MenuOutlined />}
                onClick={() => setSidebarVisible(true)}
                style={{ fontSize: '16px' }}
              />
            )}
            <h1 style={{ margin: 0, color: '#1890ff' }}>
              Weather Dashboard
            </h1>
          </div>
          {loading && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Spin size="small" />
              <span>Updating data...</span>
            </div>
          )}
        </div>
      </Header>

      <Layout>
        {!isMobile && (
          <Sider 
            width={300} 
            style={{ 
              background: '#fafafa',
              borderRight: '1px solid #d9d9d9'
            }}
          >
            <SidebarContent />
          </Sider>
        )}

        <Layout>
          <Content style={{ display: 'flex', flexDirection: 'column' }}>
            <TimelineSlider />
            
            {error && (
              <Alert
                message="Error"
                description={error}
                type="error"
                showIcon
                style={{ margin: '8px 16px' }}
              />
            )}
            
            <div style={{ flex: 1, position: 'relative' }}>
              <Map />
            </div>
          </Content>
        </Layout>
      </Layout>

      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          title="Data Sources"
          placement="left"
          onClose={() => setSidebarVisible(false)}
          open={sidebarVisible}
          width={280}
          bodyStyle={{ padding: 0 }}
        >
          <SidebarContent />
        </Drawer>
      )}
    </Layout>
  );
};

export default Dashboard; 