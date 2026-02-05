import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, Avatar, Popover, Button, Divider } from 'antd'; 
import { LogoutOutlined } from '@ant-design/icons';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';

const { Content, Header } = Layout;

const App: React.FC = () => {
  
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        
        
        <Layout style={{ 
          marginLeft: collapsed ? 80 : 250, 
          transition: 'margin-left 0.2s',
          backgroundColor: '#f5f7fa', 
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }}> 
          
          
          <Header style={{ 
            background: '#f5f7fa', 
            display: 'flex', 
            justifyContent: 'flex-end', 
            alignItems: 'center',
            padding: '0 40px',
            height: '80px',
            width: '100%'
          }}>
            <Popover 
              placement="bottomRight" 
              trigger="hover"
              content={
                <div style={{ width: '240px', padding: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <Avatar 
                      size={40} 
                      style={{ backgroundColor: '#101a30', color: '#00b5ad', fontWeight: 'bold' }}
                    >
                      MS
                    </Avatar>
                    <div style={{ lineHeight: '1.2' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#101a30' }}>
                        Milena Santana Borges
                      </div>
                      <div style={{ fontSize: '12px', color: '#8c8c8c' }}>
                        milena.santana@energy.org.br
                      </div>
                    </div>
                  </div>
                  <Divider style={{ margin: '8px 0' }} />
                  <Button 
                    type="text" 
                    icon={<LogoutOutlined />} 
                    style={{ 
                      width: '100%', 
                      textAlign: 'left', 
                      display: 'flex', 
                      alignItems: 'center',
                      color: '#101a30'
                    }}
                  >
                    Sair
                  </Button>
                </div>
              }
            >
              <Avatar 
                size={45} 
                style={{ 
                  backgroundColor: '#101a30', 
                  color: '#00b5ad',       
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  border: '2px solid #fff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              >
                MS
              </Avatar>
            </Popover>
          </Header>

         
          <Content style={{ 
            padding: '0 40px 40px 40px', 
            background: '#f5f7fa', 
            display: 'flex', 
            flexDirection: 'column',
            flex: 1 
          }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/usuarios" element={<UserList />} />
              <Route path="/usuarios/novo" element={<UserForm />} />
              <Route path="/usuarios/editar/:id" element={<UserForm />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
};

export default App;