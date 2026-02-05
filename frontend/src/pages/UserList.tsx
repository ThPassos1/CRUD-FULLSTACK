import React, { useEffect, useState, useCallback } from 'react';
import { Table, Button, Input, Space, Typography, Card, message, Drawer, Divider, Modal } from 'antd';
import { 
  PlusOutlined, 
  SearchOutlined, 
  EyeOutlined, 
  EditOutlined, 
  DeleteOutlined,
  LeftOutlined,
  RightOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './UserList.css';

const { Title, Text } = Typography;

interface User {
  id: number;
  nome: string;
  email?: string;
  matricula?: string;
  dataCriacao?: string;
  ultimaEdicao?: string;
}

const UserList: React.FC = () => {
  const navigate = useNavigate();
  
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/usuarios');
      const data = response.data?.usuarios || [];
      setUsers(data);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      message.error('Erro ao conectar com o banco de dados');
    } finally {
      setLoading(false);
    }
  }, []);

 
  useEffect(() => { 
    fetchUsers(); 
  }, [fetchUsers]);

 
  useEffect(() => {
    window.addEventListener('focus', fetchUsers);
    return () => window.removeEventListener('focus', fetchUsers);
  }, [fetchUsers]);

  const filteredUsers = users.filter(user => 
    user.nome?.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setIsDrawerOpen(true);
  };

  const showDeleteConfirm = (user: User) => {
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!userToDelete) return;
    
    try {
      setLoading(true);
      await api.delete(`/usuarios/${userToDelete.id}`); 
      
      message.success('Usuário removido com sucesso');

      fetchUsers();
    } catch (error) {
      message.error('Erro ao excluir usuário no banco de dados');
    } finally {
      setLoading(false);
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
    }
  };

  const columns = [
    {
      title: 'Nome',
      dataIndex: 'nome',
      key: 'nome',
      render: (text: string) => <span className="user-name-cell">{text}</span>,
    },
    {
      title: 'Ações',
      key: 'actions',
      width: 150,
      align: 'right' as const,
      render: (_: any, record: User) => (
        <Space size="middle">
          <EyeOutlined 
            className="action-icon view"
            onClick={() => handleViewUser(record)}
          />
          <EditOutlined 
            className="action-icon edit"
            onClick={() => navigate(`/usuarios/editar/${record.id}`)} 
          />
          <DeleteOutlined 
            className="action-icon delete"
            onClick={() => showDeleteConfirm(record)}
          />
        </Space>
      ),
    },
  ];

  const totalPages = Math.ceil(filteredUsers.length / 15) || 1;

  return (
    <div className="user-list-page-container">
      <div className="header-section">
        <Title level={2} className="page-title">Usuários</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => navigate('/usuarios/novo')}
          className="btn-cadastrar-user"
        >
          Cadastrar Usuário
        </Button>
      </div>

      <div className="search-section">
        <Input
          placeholder="Pesquisa"
          prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
          className="search-input-field"
        />
      </div>

      <Card className="user-list-card">
        <div className="table-container">
          <Table 
            columns={columns} 
            dataSource={filteredUsers} 
            rowKey="id" 
            loading={loading}
            pagination={false}
            className="custom-table"
          />
        </div>

        <div className="custom-footer">
          <div className="footer-left">
            <Text className="total-text">
              Total de itens: <strong>{filteredUsers.length}</strong>
            </Text>
          </div>

          <div className="footer-right">
            <Text className="items-per-page">
              Itens por página <strong>15</strong>
            </Text>
            
            <Space size="small" className="pagination-wrapper">
              <span className="pagination-jump">|&lt;</span>
              <LeftOutlined className="pagination-arrow" />
              <div className="active-page-indicator">1</div>
              <RightOutlined className="pagination-arrow" />
              <span className="pagination-jump">
                de {totalPages} &gt;|
              </span>
            </Space>
          </div>
        </div>
      </Card>

      <Modal
        open={isDeleteModalOpen}
        onCancel={() => setIsDeleteModalOpen(false)}
        footer={null}
        centered
        width={400}
        className="confirm-delete-modal"
      >
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <Title level={4} style={{ marginBottom: '8px' }}>Deseja excluir?</Title>
          <Text type="secondary">O usuário será excluído.</Text>
          
          <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <Button 
              onClick={() => setIsDeleteModalOpen(false)}
              className="btn-modal-cancel"
            >
              Não
            </Button>
            <Button 
              type="primary"
              onClick={handleDelete}
              className="btn-modal-confirm"
              loading={loading}
            >
              Sim
            </Button>
          </div>
        </div>
      </Modal>

      <Drawer
        title={<span style={{ fontWeight: 'bold' }}>Visualizar Usuário</span>}
        placement="right"
        onClose={() => setIsDrawerOpen(false)}
        open={isDrawerOpen}
        width={450}
        footer={
          <div style={{ textAlign: 'center', padding: '10px' }}>
            <Button 
              onClick={() => setIsDrawerOpen(false)} 
              style={{ width: '120px', borderRadius: '8px' }}
            >
              Fechar
            </Button>
          </div>
        }
      >
        {selectedUser && (
          <div className="drawer-content">
            <Divider orientation="vertical" plain className="drawer-divider">
              Dados do Usuário
            </Divider>
            
            <div style={{ display: 'flex', gap: '40px', marginBottom: '20px' }}>
              <div>
                <Text type="secondary" className="field-label">Nome</Text>
                <div className="field-value">{selectedUser.nome}</div>
              </div>
              <div>
                <Text type="secondary" className="field-label">Matrícula</Text>
                <div className="field-value">{selectedUser.matricula || '---'}</div>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <Text type="secondary" className="field-label">E-mail</Text>
              <div className="field-value">{selectedUser.email || '---'}</div>
            </div>

            <Divider orientation="vertical" plain className="drawer-divider">
              Detalhes
            </Divider>

            <div style={{ display: 'flex', gap: '40px' }}>
              <div>
                <Text type="secondary" className="field-label">Data de criação</Text>
                <div className="field-value">{selectedUser.dataCriacao || '---'}</div>
              </div>
              <div>
                <Text type="secondary" className="field-label">Última edição</Text>
                <div className="field-value">{selectedUser.ultimaEdicao || '---'}</div>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default UserList;