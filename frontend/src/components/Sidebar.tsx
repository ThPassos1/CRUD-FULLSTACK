import React from 'react';
import { Layout, Menu, Button } from 'antd';
import { 
  HomeOutlined, 
  IdcardOutlined, 
  UserOutlined,
  LeftOutlined,
  RightOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;


interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: 'Home',
      onClick: () => navigate('/'),
    },
    {
      key: 'sub1',
      icon: <IdcardOutlined />,
      label: 'Controle de Acesso',
      children: [
        {
          key: '/usuarios',
          icon: <UserOutlined />,
          label: 'Usuários',
          onClick: () => navigate('/usuarios'),
        },
      ],
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null} 
      width={250}
      collapsedWidth={80} 
      style={{
        overflow: 'visible', 
        height: '100vh',
        position: 'fixed',
        left: 0,
        backgroundColor: '#101a30', 
        zIndex: 1001, 
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s'
      }}
    >
     
      <Button
        onClick={() => setCollapsed(!collapsed)}
        icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
        style={{
          position: 'absolute',
          right: '-12px', 
          top: '32px',
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#fff',
          border: '1px solid #f0f0f0',
          fontSize: '10px',
          color: '#101a30',
          zIndex: 1002,
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          cursor: 'pointer'
        }}
      />

     
      <div style={{ padding: collapsed ? '30px 0' : '30px 24px', textAlign: collapsed ? 'center' : 'left' }}>
        <h1 style={{ color: '#fff', margin: 0, fontSize: collapsed ? '20px' : '24px', fontWeight: 'bold' }}>
          {collapsed ? (
            <span style={{ color: '#00b5ad' }}>WL<span style={{ color: '#00b5ad' }}>.</span></span>
          ) : (
            <>Wen<span style={{ color: '#00b5ad' }}>Lock.</span></>
          )}
        </h1>
      </div>

     
      <Menu
        theme="dark"
        mode="inline"
        defaultOpenKeys={['sub1']}
        selectedKeys={[location.pathname]}
        inlineCollapsed={collapsed}
        style={{ 
          backgroundColor: '#101a30', 
          borderRight: 0,
          flexGrow: 1 
        }}
        items={menuItems}
      />

    
      {!collapsed && (
        <div style={{ 
          padding: '20px 24px', 
          color: '#ffffff', 
          fontSize: '11px', 
          opacity: 0.8,
          position: 'absolute',
          bottom: 0,
          width: '100%'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
            © WenLock
          </div>
          <div style={{ fontSize: '10px' }}>
            Power by Conecthus
          </div>
          <div style={{ fontSize: '10px' }}>
            V 0.0.0
          </div>
        </div>
      )}
      
      <style>{`
        .ant-menu-dark.ant-menu-inline .ant-menu-item-selected {
          background-color: #00b5ad !important; 
          color: white !important;
        }
        .ant-menu-sub.ant-menu-inline {
          background: #101a30 !important;
        }
        .ant-menu-inline-collapsed > .ant-menu-item, 
        .ant-menu-inline-collapsed > .ant-menu-submenu > .ant-menu-submenu-title {
          padding: 0 calc(50% - 10px) !important;
        }
      `}</style>
    </Sider>
  );
};

export default Sidebar;