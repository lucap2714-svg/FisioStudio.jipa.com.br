
import { UserRole, Student, ClassSession, AppSettings, BillingStatus } from './types';

export const INITIAL_SETTINGS: AppSettings = {
  checkInWindowMinutes: 20,
  defaultCapacity: 8,
  kioskWindowBeforeMinutes: 30,
  kioskWindowAfterMinutes: 60,
  kioskExitPin: '1234',
  kioskQrTimeoutSeconds: 15,
  kioskRefreshIntervalSeconds: 45,
};

export const MOCK_PROFESSIONALS = [
  {
    id: 'prof-1',
    name: 'Alina Holanda',
    email: 'alina@fisiostudio.com',
    role: UserRole.PROFESSIONAL,
    crefito: '18/352245-F'
  },
  {
    id: 'prof-2',
    name: 'Yara Cavalcante',
    email: 'yara@fisiostudio.com',
    role: UserRole.PROFESSIONAL,
    crefito: '18/339104-F'
  },
  {
    id: 'prof-3',
    name: 'Bárbara de Farias',
    email: 'barbara@fisiostudio.com',
    role: UserRole.PROFESSIONAL,
    crefito: '339371-.F'
  }
];

export const WEEK_DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

// RECUPERAÇÃO DOS ALUNOS DIGITADOS (Conforme lista fornecida no contexto crítico)
export const MOCK_STUDENTS: Student[] = [
  { id: 'rec-1', name: 'Rafaela Camila R da Silva', phone: '92 993215720', studentType: 'Wellhub', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-2', name: 'Ana Carolina Mendes', phone: '69993894785', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-3', name: 'Renato Antonio', phone: '35 988327096', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-4', name: 'Katrielly dos Reis', phone: '69 999826539', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-5', name: 'Mario Marcos da Silva', phone: '69 99304 9197', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-6', name: 'Pamela Rodrigues', phone: '69 99225 0273', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-7', name: 'Claudenice Adrisen', phone: '69 99218 7872', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-8', name: 'Elizabet Braga Nunes', phone: '69 99239 4013', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-9', name: 'Raiza Emanuelle Ramalho', phone: '69 99236 6293', studentType: 'Wellhub', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-10', name: 'Izabel Ferreira de Jesus', phone: '69 99945 2049', studentType: 'Avulso', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-11', name: 'Elessandra Souza Nascimento', phone: '69 99919 1813', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-12', name: 'Vanuza Alvez', phone: '69 99351 5622', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-13', name: 'Elizabete Ladislau', phone: '69 99244 7672', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-14', name: 'Giovanna Rufini de Andrade', phone: '69 99224 2760', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
  { id: 'rec-15', name: 'Catia Augusta', phone: '69 999711771', studentType: 'Fixo', active: true, role: UserRole.STUDENT, weeklyDays: [], weeklySchedule: [], billingStatus: BillingStatus.SEM_INFO },
];

export const MOCK_CLASSES: ClassSession[] = [];
