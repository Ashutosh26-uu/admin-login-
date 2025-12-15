# Curelex Admin Portal

Separate admin system for HealthTech platform with role-based access control.

## Features
- Secure admin authentication with 2FA
- Role-based permissions (5 admin levels)
- Separate from user system
- Audit logging
- Professional dashboard

## Admin Roles
- **Super Admin**: Full system control
- **Technical Admin**: Infrastructure management
- **Medical Admin**: Doctor/hospital verification
- **Compliance Admin**: Audit and privacy
- **Support Admin**: Issue resolution

## Setup
```bash
npm install
npm start
```

## Security
- Separate authentication from users
- 2-hour session timeout
- Mandatory 2FA for all admins
- Activity logging for compliance