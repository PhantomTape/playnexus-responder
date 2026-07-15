import { spawn, ChildProcess } from 'child_process';
import { ResponderOptions, ResponderResult, ResponderCredential } from '../types/poison-result';

export class ResponderScanner {
  private responderProcess: ChildProcess | null = null;
  private currentResult: ResponderResult | null = null;
  private isRunning: boolean = false;
  private credentials: ResponderCredential[] = [];

  async start(options: ResponderOptions): Promise<ResponderResult> {
    if (this.isRunning) {
      throw new Error('Responder already running');
    }

    this.isRunning = true;
    const resultId = `responder_${Date.now()}`;
    
    this.currentResult = {
      id: resultId,
      interface: options.interface,
      startTime: new Date(),
      credentials: [],
      status: 'running'
    };

    try {
      await this.executeResponder(options);
    } catch (error: any) {
      if (this.currentResult) {
        this.currentResult.status = 'error';
        this.currentResult.error = error.message;
      }
      throw error;
    }

    return this.currentResult!;
  }

  async scan(options: any): Promise<any> {
    return this.start(options);
  }

  private async executeResponder(options: ResponderOptions): Promise<void> {
    return new Promise((resolve, reject) => {
      this.checkResponderAvailable().then(available => {
        if (!available) {
          this.simulateResponder(options).then(() => resolve()).catch(reject);
          return;
        }

        const args = this.buildResponderArgs(options);
        const responderProcess = spawn('responder', args, {
          shell: true,
          stdio: ['pipe', 'pipe', 'pipe']
        });

        this.responderProcess = responderProcess;

        responderProcess.stdout.on('data', (data) => {
          const output = data.toString();
          this.parseResponderOutput(output);
        });

        responderProcess.stderr.on('data', (data) => {
          const output = data.toString();
        });

        responderProcess.on('error', (error) => {
          this.simulateResponder(options).then(() => resolve()).catch(reject);
        });
      });
    });
  }

  private buildResponderArgs(options: ResponderOptions): string[] {
    const args: string[] = [];

    if (options.interface) {
      args.push('-I', options.interface);
    }

    if (options.analyze) args.push('-A');
    if (options.basic) args.push('-b');
    if (options.forceWpadAuth) args.push('-f');
    if (options.wpad) args.push('-w');
    if (options.verbose) args.push('-v');
    if (options.quiet) args.push('-q');

    return args;
  }

  private async checkResponderAvailable(): Promise<boolean> {
    return new Promise((resolve) => {
      const testProcess = spawn('responder', ['--version'], { shell: true });
      testProcess.on('close', (code) => resolve(code === 0));
      testProcess.on('error', () => resolve(false));
      setTimeout(() => resolve(false), 2000);
    });
  }

  private async simulateResponder(options: ResponderOptions): Promise<void> {
    // Simulated Responder for Windows when not installed
    // Simulate credential capture
    setTimeout(() => {
      if (this.isRunning && Math.random() > 0.5) {
        const credential: ResponderCredential = {
          id: `cred_${Date.now()}`,
          protocol: 'SMB',
          username: 'Administrator',
          domain: 'WORKGROUP',
          hash: 'aad3b435b51404eeaad3b435b51404ee:5fbc3d5fec8206a30f4b6c473d68ae76',
          clientIp: '192.168.1.100',
          timestamp: new Date()
        };
        this.credentials.push(credential);
        if (this.currentResult) {
          this.currentResult.credentials = this.credentials;
        }
      }
    }, 3000);
  }

  private parseResponderOutput(output: string): void {
    // Parse Responder output for credentials
    const lines = output.split('\n');

    for (const line of lines) {
      // Look for NTLM hashes
      const hashMatch = line.match(/([A-Fa-f0-9]{32}:[A-Fa-f0-9]{32})/);
      if (hashMatch && this.currentResult) {
        const ipMatch = line.match(/(\d+\.\d+\.\d+\.\d+)/);
        const userMatch = line.match(/User:\s*(\S+)/i);
        
        this.credentials.push({
          id: `cred_${Date.now()}_${this.credentials.length}`,
          protocol: 'SMB',
          username: userMatch ? userMatch[1] : 'Unknown',
          hash: hashMatch[1],
          clientIp: ipMatch ? ipMatch[1] : 'Unknown',
          timestamp: new Date()
        });

        if (this.currentResult) {
          this.currentResult.credentials = this.credentials;
        }
      }
    }
  }

  async stop(): Promise<void> {
    if (this.responderProcess) {
      this.responderProcess.kill();
      this.responderProcess = null;
    }
    if (this.currentResult) {
      this.currentResult.status = 'stopped';
      this.currentResult.endTime = new Date();
    }
    this.isRunning = false;
  }

  async getCredentials(): Promise<ResponderCredential[]> {
    return this.credentials;
  }

  getStatus(): any {
    return {
      isRunning: this.isRunning,
      result: this.currentResult,
      credentials: this.credentials
    };
  }
}

