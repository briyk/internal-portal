import type { Role, Service, User } from "@/lib/api/types";

export const MOCK_DEVELOPMENT_PASSWORD = "portal";

export const mockUsers: readonly User[] = [
  {
    id: "0b6f1c1e-3f0a-4d53-9a51-0d2d6a1f0001",
    username: "a.almansoori",
    displayName: { ar: "أحمد المنصوري", en: "Ahmed Al Mansoori" },
    jobTitle: {
      ar: "أخصائي أول — إدارة تقنية المعلومات",
      en: "Senior Specialist — Information Technology",
    },
    roles: ["EMPLOYEE"],
  },
  {
    id: "0b6f1c1e-3f0a-4d53-9a51-0d2d6a1f0002",
    username: "s.alkaabi",
    displayName: { ar: "سارة الكعبي", en: "Sara Al Kaabi" },
    jobTitle: {
      ar: "مدير إدارة تقنية المعلومات",
      en: "Director — Information Technology",
    },
    roles: ["EMPLOYEE", "MANAGER"],
  },
  {
    id: "0b6f1c1e-3f0a-4d53-9a51-0d2d6a1f0003",
    username: "n.alali",
    displayName: { ar: "نورة العلي", en: "Noura Al Ali" },
    jobTitle: { ar: "موظف الموارد البشرية", en: "HR Officer" },
    roles: ["EMPLOYEE", "HR_OFFICER"],
  },
  {
    id: "0b6f1c1e-3f0a-4d53-9a51-0d2d6a1f0004",
    username: "admin",
    displayName: { ar: "مدير النظام", en: "System Administrator" },
    jobTitle: { ar: "إدارة المنصة", en: "Platform Administration" },
    roles: ["ADMINISTRATOR"],
  },
  {
    id: "0b6f1c1e-3f0a-4d53-9a51-0d2d6a1f0005",
    username: "k.visitor",
    displayName: { ar: "خالد الزائر", en: "Khalid Visitor" },
    jobTitle: { ar: "حساب بدون صلاحيات", en: "Account without roles" },
    roles: [],
  },
];

interface SeededService extends Service {
  visibleTo: readonly Role[];
}

const leaveAndAttendance = {
  code: "LEAVE_ATTENDANCE",
  name: { ar: "الإجازات والحضور", en: "Leave and Attendance" },
};
const humanResources = {
  code: "HUMAN_RESOURCES",
  name: { ar: "الموارد البشرية", en: "Human Resources" },
};
const facilities = {
  code: "FACILITIES",
  name: { ar: "المرافق والخدمات العامة", en: "Facilities" },
};
const hrDepartment = {
  ar: "إدارة الموارد البشرية",
  en: "Human Resources Department",
};
const everyone: readonly Role[] = [
  "EMPLOYEE",
  "MANAGER",
  "HR_OFFICER",
  "ADMINISTRATOR",
];

export const mockServices: readonly SeededService[] = [
  {
    code: "LEAVE_REQUEST",
    name: { ar: "طلب إجازة", en: "Leave Request" },
    category: leaveAndAttendance,
    ownerDepartment: hrDepartment,
    available: true,
    visibleTo: everyone,
  },
  {
    code: "SALARY_CERTIFICATE",
    name: { ar: "شهادة راتب", en: "Salary Certificate" },
    category: humanResources,
    ownerDepartment: hrDepartment,
    available: false,
    visibleTo: everyone,
  },
  {
    code: "MEETING_ROOM_BOOKING",
    name: { ar: "حجز قاعة اجتماعات", en: "Meeting Room Booking" },
    category: facilities,
    ownerDepartment: {
      ar: "إدارة الخدمات العامة",
      en: "General Services Department",
    },
    available: false,
    visibleTo: everyone,
  },
  {
    code: "SERVICE_ADMINISTRATION",
    name: { ar: "إدارة الخدمات", en: "Service Administration" },
    category: {
      code: "ADMINISTRATION",
      name: { ar: "الإدارة", en: "Administration" },
    },
    ownerDepartment: {
      ar: "إدارة تقنية المعلومات",
      en: "Information Technology Department",
    },
    available: false,
    visibleTo: ["ADMINISTRATOR"],
  },
];

export function servicesVisibleTo(user: User): Service[] {
  return mockServices
    .filter((service) =>
      service.visibleTo.some((role) => user.roles.includes(role)),
    )
    .map((service) => ({
      code: service.code,
      name: service.name,
      category: service.category,
      ownerDepartment: service.ownerDepartment,
      available: service.available,
    }));
}
