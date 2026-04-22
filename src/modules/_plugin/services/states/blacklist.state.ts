import { DEFAULT_IGNORED_IPS } from '@common/constants';
import { BlacklistReportModel } from '@libs/contracts/models';

export class BlacklistState {
    private enabled = false;
    private blockDuration: number | null = null;
    private ignoredIps = new Set<string>();
    private ignoredUsers = new Set<string>();
    private blockedUrls = new Set<string>();
    private blockedIps = new Set<string>();
    private reports: BlacklistReportModel[] = [];

    get isEnabled(): boolean {
        return this.enabled;
    }

    get duration(): number | null {
        return this.blockDuration;
    }

    configure(blockDuration: number): void {
        this.enabled = true;
        this.blockDuration = blockDuration;
    }

    setIgnoredIps(ips: string[]): void {
        this.ignoredIps = new Set(ips);
    }

    setIgnoredUsers(users: string[]): void {
        this.ignoredUsers = new Set(users);
    }

    setBlockedUrls(urls: string[]): void {
        this.blockedUrls = new Set(urls);
    }

    setBlockedIps(ips: string[]): void {
        this.blockedIps = new Set(ips);
    }

    isIpIgnored(ip: string): boolean {
        return this.ignoredIps.has(ip) || DEFAULT_IGNORED_IPS.has(ip);
    }

    isUserIgnored(userId: string): boolean {
        return this.ignoredUsers.has(userId);
    }

    isUrlBlocked(url: string): boolean {
        return this.blockedUrls.has(url);
    }

    isIpBlocked(ip: string): boolean {
        return this.blockedIps.has(ip);
    }

    addReport(report: BlacklistReportModel): void {
        this.reports.push(report);
    }

    flushReports(): BlacklistReportModel[] {
        const flushed = this.reports;
        this.reports = [];
        return flushed;
    }

    get reportsCount(): number {
        return this.reports.length;
    }

    reset(): void {
        this.enabled = false;
        this.blockDuration = null;
        this.ignoredIps.clear();
        this.ignoredUsers.clear();
        this.blockedUrls.clear();
        this.blockedIps.clear();
    }
}