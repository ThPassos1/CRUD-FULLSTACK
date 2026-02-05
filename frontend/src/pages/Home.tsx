import React from 'react';
import { Card, Button, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      
    
      <Title 
        level={2} 
        style={{ 
          color: '#101a30', 
          fontWeight: 'bold', 
          marginBottom: '24px',
          textAlign: 'left' 
        }}
      >
        Home
      </Title>

      <Card 
        style={{ 
          width: '100%', 
          textAlign: 'center', 
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          padding: '40px',
          border: 'none'
        }}
      >
        <div style={{ textAlign: 'left', marginBottom: '40px' }}>
          <h2 style={{ margin: 0, fontSize: '28px', color: '#101a30', fontWeight: 'bold' }}>
            Olá Millena!
          </h2>
          <p style={{ color: '#8c8c8c', fontSize: '16px' }}>
            05, Fevereiro 2026
          </p>
        </div>
        
        <img 
          src="https://img.freepik.com/vetores-gratis/ilustracao-do-conceito-de-inovacao_114360-5848.jpg" 
          alt="Boas-vindas" 
          style={{ width: '350px', marginBottom: '40px' }} 
        />
        
        <div style={{ marginTop: '20px' }}>
          <Button 
            size="large" 
            onClick={() => navigate('/usuarios')}
            style={{ 
              width: '350px', 
              height: '55px', 
              fontWeight: '500',
              borderRadius: '8px',
              border: '1px solid #d9d9d9',
              color: '#101a30',
              fontSize: '16px'
            }}
          >
            Bem-vindo ao WenLock!
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Home;