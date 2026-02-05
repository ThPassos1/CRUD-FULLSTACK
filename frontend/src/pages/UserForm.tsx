import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Card, Typography, Row, Col, message } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const { Title } = Typography;

const UserForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [form] = Form.useForm();
  const isEditing = Boolean(id);
  
  const [submittable, setSubmittable] = useState(false);
  const values = Form.useWatch([], form);

  useEffect(() => {
    form.validateFields({ validateOnly: true })
      .then(() => setSubmittable(true))
      .catch(() => setSubmittable(false));
  }, [values, form]);

  useEffect(() => {
    if (isEditing) {
      api.get(`/usuarios/${id}`)
        .then(response => form.setFieldsValue(response.data))
        .catch(() => message.error('Erro ao carregar dados do usuário'));
    }
  }, [id, isEditing, form]);

  const onFinish = async (formValues: any) => {
    try {
      const { confirmarSenha, ...payload } = formValues;
      
      if (isEditing) {
        await api.put(`/usuarios/${id}`, payload);
        message.success('Usuário atualizado!');
      } else {
        await api.post('/usuarios', payload);
        message.success('Usuário cadastrado!');
      }
      navigate('/usuarios');
    } catch (error: any) {
      console.error('Erro detalhado do servidor:', error.response?.data);
      message.error('Erro ao salvar usuário no banco de dados.');
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '1100px', padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
        <ArrowLeftOutlined 
          onClick={() => navigate('/usuarios')} 
          style={{ fontSize: '20px', marginRight: '16px', cursor: 'pointer', color: '#101a30' }} 
        />
        <Title level={2} style={{ margin: 0, color: '#101a30', fontWeight: 'bold' }}>
          {isEditing ? 'Editar Usuário' : 'Cadastro de Usuário'}
        </Title>
      </div>

      <Card style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: 'none' }}>
        <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
          
          <Title level={5} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', color: '#101a30' }}>
            Dados do Usuário
          </Title>
          
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item 
                label={<strong>Nome Completo</strong>} 
                name="nome" 
                rules={[
                  { required: true, message: 'Campo obrigatório' }, 
                  { pattern: /^[A-Za-zÀ-ÿ\s]+$/, message: 'Apenas letras' }
                ]}
              >
                <Input placeholder="Insira o nome completo*" style={{ height: '45px' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                label={<strong>Matrícula</strong>} 
                name="matricula" 
                rules={[
                  { required: true, message: 'Campo obrigatório' }, 
                  { pattern: /^\d+$/, message: 'Apenas números' }
                ]}
              >
                <Input placeholder="Insira o Nº da matrícula" style={{ height: '45px' }} maxLength={10} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={24}>
            <Col span={12}>
              <Form.Item 
                label={<strong>E-mail</strong>} 
                name="email" 
                rules={[
                  { required: true, message: 'Campo obrigatório' },
                  { type: 'email', message: 'Insira um e-mail válido' }
                ]}
              >
                <Input placeholder="Insira o E-mail*" style={{ height: '45px' }} />
              </Form.Item>
            </Col>
          </Row>

          <Title level={5} style={{ borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', marginTop: '30px', color: '#101a30' }}>
            Dados de acesso
          </Title>
          
          <Row gutter={24}>
            <Col span={12}>
              <Form.Item 
                label={<strong>Senha</strong>} 
                name="senha" 
                rules={[
                  { required: !isEditing, message: 'Senha obrigatória' }, 
                  { pattern: /^(?=.*[a-zA-Z])(?=.*[0-9]).+$/, message: 'Deve conter letras e números' },
                  { len: 6, message: 'Deve ter exatamente 6 dígitos' }
                ]}
              >
                <Input.Password placeholder="Senha" style={{ height: '45px' }} maxLength={6} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item 
                label={<strong>Repetir Senha</strong>} 
                name="confirmarSenha" 
                dependencies={['senha']}
                rules={[
                  { required: !isEditing, message: 'Confirmação obrigatória' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('senha') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('As senhas não coincidem!'));
                    },
                  }),
                ]}
              >
                <Input.Password placeholder="Repetir Senha" style={{ height: '45px' }} maxLength={6} />
              </Form.Item>
            </Col>
          </Row>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '40px' }}>
            <Button 
              onClick={() => navigate('/usuarios')}
              style={{ borderRadius: '6px', height: '45px', padding: '0 30px' }}
            >
              Cancelar
            </Button>
            <Button 
                type="primary" 
                htmlType="submit" 
                disabled={!submittable}
                style={{ 
                  background: submittable ? '#00b5ad' : '#d9d9d9', 
                  borderColor: submittable ? '#00b5ad' : '#d9d9d9',
                  borderRadius: '6px',
                  height: '45px',
                  padding: '0 45px',
                  fontWeight: 'bold'
                }}
            >
              {isEditing ? 'Salvar' : 'Cadastrar'}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default UserForm;