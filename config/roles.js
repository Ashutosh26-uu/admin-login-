const ADMIN_ROLES = {
  SUPER_ADMIN: 'super_admin',
  TECHNICAL_ADMIN: 'technical_admin', 
  MEDICAL_ADMIN: 'medical_admin',
  COMPLIANCE_ADMIN: 'compliance_admin',
  SUPPORT_ADMIN: 'support_admin'
};

const PERMISSIONS = {
  [ADMIN_ROLES.SUPER_ADMIN]: ['*'],
  [ADMIN_ROLES.TECHNICAL_ADMIN]: ['system', 'infrastructure', 'apis'],
  [ADMIN_ROLES.MEDICAL_ADMIN]: ['doctors', 'hospitals', 'verification'],
  [ADMIN_ROLES.COMPLIANCE_ADMIN]: ['audit', 'privacy', 'reports'],
  [ADMIN_ROLES.SUPPORT_ADMIN]: ['issues', 'read_only']
};

module.exports = { ADMIN_ROLES, PERMISSIONS };