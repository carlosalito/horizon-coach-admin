import { UserEntity, UserLanguage, UserRole } from '@horizon/user/domain/entities/user_entity';
import { UserListResultEntity } from '@horizon/user/domain/entities/user_list_result_entity';
import { UserTeamSummaryEntity } from '@horizon/user/domain/entities/user_team_summary_entity';
import type {
  GetUserTeamSummaryProps,
  ListUsersProps,
} from '@horizon/user/domain/repositories/user_repository';

const MOCK_TENANT_ID = '01JMOCKTENANT00000000000001';

const MOCK_CLIENT_USERS: Record<string, unknown>[] = [
  {
    id: '01JMOCKUSER000000000000001',
    email: 'beatriz.silva@email.com',
    name: 'Beatriz Silva',
    phone: '(11) 98765-4321',
    firebaseId: 'firebase-beatriz',
    imageProfile:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA1lygX1ovJy3ekHdhWOzw_U509gUtVCOsdvQiPd_YdbYDlao0fVzxf5FbnYmqvVmy_egza0SOxBZyXxRv975p_HWl8SUDJBC027tFFbQZdHKkWePESXudDBsScb-fn-E29Z4FNTTZkqDHwyiv6SUyaBib4a_Jb3rllKuhQSe1Tt8HnblWbjYPf4doIbrCk8UJ_cer6Kpw_85GMFdq5Yzpj2bpI7Vwc-NdZBlXEVUb0ZZfYX2ygAvXXDPMk4JXqPst7Ke22QoxeWQ',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Ibirapuera', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000002',
    email: 'ricardo.m@email.com',
    name: 'Ricardo Menezes',
    phone: '(11) 91234-5678',
    firebaseId: 'firebase-ricardo',
    imageProfile:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDgofB5CugqCHVJ6JwrsYdrtB8R5PI_A9sHPluuENRji0W69gPv08jLCl43ZrGkxWDRcLotDk7gRLdIR_rGGUP4Wq58vDq21f0FOn0UYrtJ_WQzvR6mb_XjCHzcRcl3PumuMUykj3bOKeenCu5zzIDQfzTMBopxhZza1NSGF1r9Cu_QXKDgAIpzKwZ_mue0b4vWOzmBPcmAlRM_4LmoDqU2Trkr276tyiA09E7f_6mAE91jIgPHBm8Q1rEnHcX1EDtB_TCMipC1NQ',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Villa-Lobos', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000003',
    email: 'julia.f@email.com',
    name: 'Julia Fernandes',
    phone: '(11) 97777-8888',
    firebaseId: null,
    imageProfile:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBVo7gExkT0pvWQdlBBSWmEYAwouXbX8ONybdGMkMOtzhH_stcE4NnVn0MQnGPefM7cxDQP3DgFVgcPnj9C-jUzDQM4fKI2ydhhYaWCtiYdBV_3vWfmqRQAEKOaDOn-6XtXZnF4v0_WoYkecp_vEepVgqqADECVl9o_MaIvutaYjiNgcriIV2NdGjk8X_9_MDrYEWyTJtCLeu2Nm_hKO1F3dyKwGMTGWbKPQpWpnr7KH5oMf1XuXvuGQrpeTG5auO2oHHPLyqLFJQ',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'USP', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000004',
    email: 'carlos.mendes@email.com',
    name: 'Carlos Mendes',
    phone: '(11) 95555-4444',
    firebaseId: 'firebase-carlos',
    imageProfile:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCWJzyun99V9fhBTFKeKgb0OJQnVrDFmjoDiXoSGEA30cjn4F4e0OWzFUkWNGhgwCdW3HOdoWUfueMPF5QNtSdI7yHeqN1FoLGy37OX2mRm5X00EmNk8amh72ox3VVmoiKSiKp3eyRPn-jH95jDMZ92htWVoRWwWj9dAEH7ykaPEeqMll2KxKrv5m_dhQLzNUtzD2Yh5lqHwVVuW-6Kg1DlbPeAPDEGIea5A_66cVEelZv17QQ_lfL6Ce7XYkgZVmhKtzWYj5AFzA',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Ibirapuera', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000005',
    email: 'ana.costa@email.com',
    name: 'Ana Costa',
    phone: '(11) 99876-5432',
    firebaseId: 'firebase-ana',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Pinheiros', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000006',
    email: 'pedro.santos@email.com',
    name: 'Pedro Santos',
    phone: '(11) 97654-3210',
    firebaseId: 'firebase-pedro',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Ibirapuera', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000007',
    email: 'mariana.o@email.com',
    name: 'Mariana Oliveira',
    phone: '(11) 96543-2109',
    firebaseId: null,
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Villa-Lobos', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000008',
    email: 'lucas.ferreira@email.com',
    name: 'Lucas Ferreira',
    phone: '(11) 95432-1098',
    firebaseId: 'firebase-lucas',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'USP', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000009',
    email: 'fernanda.lima@email.com',
    name: 'Fernanda Lima',
    phone: '(11) 94321-0987',
    firebaseId: 'firebase-fernanda',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Pinheiros', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000010',
    email: 'gabriel.souza@email.com',
    name: 'Gabriel Souza',
    phone: '(11) 93210-9876',
    firebaseId: 'firebase-gabriel',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Villa-Lobos', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000011',
    email: 'camila.rocha@email.com',
    name: 'Camila Rocha',
    phone: '(11) 92109-8765',
    firebaseId: null,
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'Ibirapuera', city: 'São Paulo', stateAbbr: 'SP' },
  },
  {
    id: '01JMOCKUSER000000000000012',
    email: 'diego.alves@email.com',
    name: 'Diego Alves',
    phone: '(11) 91098-7654',
    firebaseId: 'firebase-diego',
    tenantId: MOCK_TENANT_ID,
    locale: UserLanguage.pt_BR,
    roles: [UserRole.client],
    address: { neighborhood: 'USP', city: 'São Paulo', stateAbbr: 'SP' },
  },
];

function getMockUsersByRole(role: UserRole): UserEntity[] {
  return MOCK_CLIENT_USERS.map((row) => UserEntity.fromJson(row)).filter((user) => user.hasRole(role));
}

function normalizeSearch(value: string): string {
  return value.trim().toLowerCase();
}

function filterUsers(users: UserEntity[], props: ListUsersProps): UserEntity[] {
  const search = normalizeSearch(props.search ?? '');

  return users.filter((user) => {
    if (props.statusFilter === 'active' && !user.isActiveClient()) {
      return false;
    }

    if (props.statusFilter === 'inactive' && user.isActiveClient()) {
      return false;
    }

    if (!search) {
      return true;
    }

    const hub = user.getHubLabel().toLowerCase();

    return (
      user.getDisplayName().toLowerCase().includes(search) ||
      (user.email ?? '').toLowerCase().includes(search) ||
      (user.phone ?? '').includes(search) ||
      hub.includes(search)
    );
  });
}

export function buildMockUserListResult(props: ListUsersProps): UserListResultEntity {
  const filtered = filterUsers(getMockUsersByRole(props.role), props);
  const totalPages = Math.max(1, Math.ceil(filtered.length / props.pageSize));
  const page = Math.min(Math.max(1, props.page), totalPages);
  const start = (page - 1) * props.pageSize;
  const items = filtered.slice(start, start + props.pageSize);

  return new UserListResultEntity({
    items,
    total: filtered.length,
    page,
    pageSize: props.pageSize,
    totalPages,
  });
}

export function buildMockUserTeamSummary(props: GetUserTeamSummaryProps): UserTeamSummaryEntity {
  const users = getMockUsersByRole(props.role);
  const activeCount = users.filter((user) => user.isActiveClient()).length;
  const inactiveCount = users.length - activeCount;

  return new UserTeamSummaryEntity({
    activeCount,
    inactiveCount,
    newEnrollmentsThisMonth: 12,
    growthPercentage: 15,
  });
}

export { MOCK_CLIENT_USERS };
