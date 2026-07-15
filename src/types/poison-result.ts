export interface ResponderResult {
  id: string;
  interface?: string;
  startTime: Date;
  endTime?: Date;
  credentials: ResponderCredential[];
  status: 'running' | 'stopped' | 'error';
  error?: string;
}

export interface ResponderCredential {
  id: string;
  protocol: 'LLMNR' | 'NBT-NS' | 'MDNS' | 'HTTP' | 'SMB' | 'FTP' | 'LDAP' | 'MSSQL' | 'SMTP' | 'IMAP' | 'POP3';
  username: string;
  domain?: string;
  hash?: string;
  password?: string;
  clientIp: string;
  timestamp: Date;
}

export interface ResponderOptions {
  interface?: string;
  analyze?: boolean;
  basic?: boolean;
  forceWpadAuth?: boolean;
  wpad?: boolean;
  verbose?: boolean;
  quiet?: boolean;
}

